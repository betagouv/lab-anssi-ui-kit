<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      segments: { attribute: "segments", type: "Array" },
      buttonAriaLabel: { attribute: "button-aria-label", type: "String" },
      buttonLabel: { attribute: "button-label", type: "String" },
      markup: { attribute: "markup", type: "String" },
      inverse: { attribute: "inverse", type: "Boolean" },
      hasMarginVariant: { attribute: "has-margin-variant", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-breadcrumb"),
  }}
/>

<script lang="ts">
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";
  type Segment = {
    id: string;
    label: string;
    href: string;
  };
  type Markup = "a" | "button";
  export interface DsfrBreadcrumbProps {
    /** Attribut 'id' du collapse du fil d'arianne */
    id?: string;
    /** Liste des segments du fil d'arianne */
    segments: Segment[];
    /** Attribut 'aria-label' du bouton déclencheur */
    buttonAriaLabel: string;
    /** Texte du bouton déclencheur */
    buttonLabel: string;
    /** Variation inverse */
    inverse?: boolean;
    /** Tag html des boutons (default: a) */
    markup?: Markup;
    /** Si vrai, applique la possibilité de personnaliser les marges à l'aide d'une custom property */
    hasMarginVariant?: boolean;
  }

  const uid = $props.id();

  let {
    id = uid,
    segments = [],
    markup = "a",
    buttonAriaLabel = "vous êtes ici :",
    buttonLabel,
    inverse,
    hasMarginVariant,
  }: DsfrBreadcrumbProps = $props();

  let isExpanded = $state(false);
  let listElement: HTMLOListElement;

  /**
   * Indique si le segment situé à l’index donné est le dernier élément du fil d’Ariane.
   *
   * @param index - Index du segment à vérifier.
   * @returns `true` lorsque le segment est le dernier, sinon `false`.
   */
  function isLastItem(index: number) {
    return index === segments.length - 1;
  }

  /**
   * Bascule l’affichage du fil d’Ariane et, lorsqu’il est déplié,
   * déplace le focus sur le premier lien ou bouton de la liste.
   */
  function handleExpand() {
    isExpanded = !isExpanded;

    if (!isExpanded) return;

    requestAnimationFrame(() => {
      const firstLink = listElement?.querySelector<HTMLElement>("a, button");

      firstLink?.focus();
    });
  }
</script>

<nav
  role="navigation"
  class={[
    "fr-breadcrumb",
    { "fr-breadcrumb--inverse": inverse, "fr-breadcrumb--margin": hasMarginVariant },
  ]}
  aria-label={buttonAriaLabel}
>
  <button
    type="button"
    class="fr-breadcrumb__button"
    aria-expanded={isExpanded}
    aria-controls={id}
    onclick={handleExpand}
  >
    {buttonLabel}
  </button>
  <div {id} class={["fr-collapse", { "fr-collapse--expanded": isExpanded }]}>
    <ol bind:this={listElement} class="fr-breadcrumb__list">
      {#each segments as segment, index (segment.id)}
        <li>
          <svelte:element
            this={markup === "button" ? "button" : "a"}
            class="fr-breadcrumb__link"
            id={segment.id}
            type={markup === "button" ? "button" : undefined}
            href={markup === "a" && !isLastItem(index) ? segment.href : undefined}
            aria-current={isLastItem(index) ? "page" : undefined}
          >
            {segment.label}
          </svelte:element>
        </li>
      {/each}
    </ol>
  </div>
</nav>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/button";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/link";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/cursor";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/list";
  @import "@gouvfr/dsfr/src/dsfr/core/style/collapse/module";
  // DSFR Component styles
  @import "@gouvfr/dsfr/src/dsfr/component/breadcrumb/main";

  @include set-shadow-host();
  @include set-dsfr-sizing("breadcrumb") {
    &--inverse {
      --text-mention-grey: var(--grey-1000-50);
      --text-default-grey: var(--grey-1000-50);
    }

    &--margin {
      margin: var(--dsfr-breadcrumb-margin, initial);
    }
  }
</style>
