<svelte:options
  customElement={{
    props: {
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      tabs: { attribute: "tabs", type: "Array" },
      ariaLabel: { attribute: "aria-label", type: "String" },
      activeTabIndex: { attribute: "active-tab-index", type: "Number", reflect: true },
    },
    extend: avecEnregistrementIdempotent("dsfr-tabs", (CustomElementClass) => {
      return class extends CustomElementClass {
        connectedCallback() {
          super.connectedCallback();

          const iconsStyleSheet = getIconsStyleSheet();
          const shadow = this.shadowRoot;

          if (shadow && !shadow.adoptedStyleSheets.includes(iconsStyleSheet)) {
            shadow.adoptedStyleSheets = [iconsStyleSheet, ...shadow.adoptedStyleSheets];
          }
        }
      };
    }),
  }}
/>

<script lang="ts">
  import { fromAction } from "svelte/attachments";
  import type { Snippet } from "svelte";
  import {
    avecEnregistrementIdempotent,
    getIconsStyleSheet,
    setIconClass,
    setThemeable,
  } from "$lib/utilitaires";
  import { createSlot } from "$lib/directives/actions.svelte";

  setThemeable($host());

  interface Tab {
    /** Identifiant unique de l'onglet, utilisé pour les attributs ARIA */
    id: string;
    /** Libellé du bouton d'onglet */
    label: string;
    /** Snippet Svelte personnalisé pour le libellé de l'onglet */
    labelSnippet?: Snippet;
    /** Contenu HTML du panneau (⚠️ XSS — ne pas passer de contenu non maîtrisé) */
    content: string;
    /** Snippet Svelte personnalisé pour le contenu du panneau */
    contentSnippet?: Snippet;
    /** Nom de l'icône DSFR (ex: "checkbox-circle-line") */
    icon?: string;
  }

  export interface DsfrTabsProps {
    /** Si true, ajoute une icone dans le titre des onglets */
    hasIcon?: boolean;
    /** Liste des onglets */
    tabs: Tab[];
    /** Valeur de aria-label sur la liste des onglets */
    ariaLabel?: string;
    /** Index de l'onglet actif à l'initialisation */
    activeTabIndex?: number;
    /** Callback appelé lors du changement d'onglet */
    ontabchanged?: (detail: { index: number; tab: Tab }) => void;
  }

  let { hasIcon, tabs = [], ariaLabel, activeTabIndex = 0, ontabchanged }: DsfrTabsProps = $props();

  let activeIndex = $derived(activeTabIndex);

  let tabsElement: HTMLDivElement | undefined;
  let tabsListElement: HTMLUListElement | undefined;

  let tabButtons: (HTMLButtonElement | null)[] = [];
  let panelEls: (HTMLDivElement | null)[] = [];

  /**
   * Détermine la direction d'animation du panneau d'onglet
   *
   * @param {number} index - L'index du panneau à analyser
   * @returns {false|string} - false si c'est le panneau actif, sinon la classe de direction
   * "fr-tabs__panel--direction-start" si index < activeIndex, sinon "fr-tabs__panel--direction-end"
   */
  function panelDirection(index: number) {
    if (index === activeIndex) return false;

    return index < activeIndex
      ? "fr-tabs__panel--direction-start"
      : "fr-tabs__panel--direction-end";
  }

  $effect(() => {
    const panel = panelEls[activeIndex];
    if (!tabsElement || !panel || !tabsListElement) return;

    const updateHeight = () => {
      const panelHeight = panel.offsetHeight;
      const listHeight = tabsListElement!.offsetHeight;
      tabsElement!.style.setProperty("--tabs-height", `${panelHeight + listHeight - 4}px`);
    };

    const observer = new ResizeObserver(updateHeight);
    observer.observe(panel);

    return () => observer.disconnect();
  });

  /**
   * Sélectionne un onglet et émet un événement personnalisé.
   *
   * @param {number} index - L'index de l'onglet à sélectionner
   * @fires tabchanged - Événement déclenché avec l'index et l'onglet sélectionné
   */
  function selectTab(index: number) {
    activeIndex = index;

    ontabchanged?.({ index, tab: tabs[index] });
    ($host() ?? tabsElement)?.dispatchEvent(
      new CustomEvent("tabchanged", { detail: { index, tab: tabs[index] }, bubbles: true }),
    );
  }

  /**
   * Navigation au clavier entre les onglets, comme le DSFR : les flèches passent à l'onglet
   * précédent ou suivant (en bouclant), Début et Fin au premier et au dernier.
   * L'onglet atteint reçoit le focus et devient actif.
   */
  function navigueAuClavier(event: KeyboardEvent) {
    const nombreOnglets = tabs.length;
    if (nombreOnglets === 0) return;

    let index: number;
    switch (event.key) {
      case "ArrowRight":
        index = (activeIndex + 1) % nombreOnglets;
        break;
      case "ArrowLeft":
        index = (activeIndex - 1 + nombreOnglets) % nombreOnglets;
        break;
      case "Home":
        index = 0;
        break;
      case "End":
        index = nombreOnglets - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(index);
    tabButtons[index]?.focus();
  }
</script>

<div class="fr-tabs" bind:this={tabsElement}>
  <ul
    class="fr-tabs__list"
    role="tablist"
    aria-label={ariaLabel}
    bind:this={tabsListElement}
    onkeydown={navigueAuClavier}
  >
    {#each tabs as tab, i (tab.id)}
      <li role="presentation">
        <button
          type="button"
          id={tab.id}
          class={[
            "fr-tabs__tab",
            tab.icon && `fr-icon-${tab.icon} fr-tabs__tab--icon-left`,
            hasIcon && tab.icon && setIconClass(tab.icon),
          ]}
          tabindex={activeIndex === i ? 0 : -1}
          role="tab"
          aria-selected={activeIndex === i}
          aria-controls={`${tab.id}-panel`}
          bind:this={tabButtons[i]}
          onclick={() => selectTab(i)}
          {@attach fromAction(createSlot, () => ($host() ? `tab-${i + 1}` : null))}
        >
          {#if tab.labelSnippet}
            {@render tab.labelSnippet()}
          {:else}
            {tab.label}
          {/if}
        </button>
      </li>
    {/each}
  </ul>
  {#each tabs as tab, i (tab.id)}
    <div
      id={`${tab.id}-panel`}
      class={["fr-tabs__panel", activeIndex === i && "fr-tabs__panel--selected", panelDirection(i)]}
      role="tabpanel"
      aria-labelledby={tab.id}
      tabindex="0"
      bind:this={panelEls[i]}
      {@attach fromAction(createSlot, () => ($host() ? `panel-${i + 1}` : null))}
    >
      {#if tab.contentSnippet}
        {@render tab.contentSnippet()}
      {:else}
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html tab.content}
      {/if}
    </div>
  {/each}
</div>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/button";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/cursor";
  @import "@gouvfr/dsfr/src/dsfr/core/style/motion/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/list";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/tap-highlight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/icon/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/scheme";
  @include _core-scheme;
  // DSFR Component styles
  @import "@gouvfr/dsfr/src/dsfr/component/tab/main";

  @include set-shadow-host();
  @include set-dsfr-sizing("tabs");
</style>
