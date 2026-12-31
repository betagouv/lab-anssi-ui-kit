<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, fn, userEvent } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    tabsArgTypes,
    tabsArgs,
    tabsProps,
  } from "@gouvfr/dsfr/src/dsfr/component/tab/template/stories/tabs-arg-types.js";

  import DsfrTabs from "$lib/dsfr/DsfrTabs.svelte";
  import DsfrBadge from "$lib/dsfr/DsfrBadge.svelte";
  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";
  import DsfrCard from "$lib/dsfr/DsfrCard.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Tab",
    component: DsfrTabs,
    args: tabsArgs,
    argTypes: {
      ...tabsArgTypes,
      "panel-n": {
        name: "panel-{n}",
        description:
          "Slot dynamique pour le contenu du panneau n (ex&nbsp;: `panel-1`, `panel-2`…). " +
          "Remplace `Tab.content` pour ce panneau.",
        table: {
          category: "Slots",
          type: { summary: "HTMLElement" },
        },
        control: false,
      },
      ontabchanged: {
        description:
          "Déclenché lors du changement d'onglet actif (clic ou navigation clavier).<br>" +
          "`detail: { index: number, tab: { id, label, content, icon? } }`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<{ index: number, tab: Tab }>" },
        },
        control: false,
      },
    },
    parameters: {
      actions: { handles: ["tabchanged"] },
      docs: {
        description: {
          component:
            "Le composant onglet permet aux utilisateurs de naviguer dans différentes sections de contenu au sein d'une même page.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/onglet)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-tabs"),
        },
      },
    },
    render: template,
  });

  let _selectedTab = $state(0);

  type Args = ComponentProps<DsfrTabs>;
</script>

{#snippet template(args: Args)}
  {@const props = tabsProps($state.snapshot(args))}
  <DsfrTabs
    tabs={props.tabs}
    ariaLabel="Exemple d'onglets"
    hasIcon={args.hasIcon || undefined}
    ontabchanged={args.ontabchanged}
  />
{/snippet}

<Story
  name="Par défaut"
  args={{ ontabchanged: fn() }}
  play={async ({ args, canvasElement, step }) => {
    const tabsData = (args as unknown as { tabs: { label: string }[] }).tabs ?? [];

    await step("Les onglets correspondent aux données", async () => {
      const tabButtons = canvasElement.querySelectorAll("[role='tab']");

      await expect(tabButtons?.length).toBe(tabsData.length);
    });

    await step("Le premier onglet est sélectionné par défaut", async () => {
      const firstTab = canvasElement.querySelector("[role='tab']");

      await expect(firstTab?.getAttribute("aria-selected")).toBe("true");
      await expect(firstTab?.textContent?.trim()).toBe(tabsData[0].label);
    });

    await step("Le clic sur le deuxième onglet le sélectionne et émet tabchanged", async () => {
      const tabButtons = canvasElement.querySelectorAll("[role='tab']");
      const secondTab = tabButtons?.[1] as HTMLButtonElement;

      await userEvent.click(secondTab);

      await expect(secondTab.getAttribute("aria-selected")).toBe("true");

      const firstTab = tabButtons?.[0] as HTMLButtonElement;

      await expect(firstTab.getAttribute("aria-selected")).toBe("false");

      await expect(args.ontabchanged).toHaveBeenCalledOnce();

      const detail = (args.ontabchanged as ReturnType<typeof fn>).mock.calls.at(-1)?.[0];

      await expect(detail.index).toBe(1);
      await expect(detail.tab.label).toBe(tabsData[1].label);
    });
  }}
/>

<Story
  name="Avec Icones"
  args={{
    hasIcon: true,
  }}
  play={async ({ canvasElement, step }) => {
    await step("Les onglets ont une icône", async () => {
      const tabButtons = canvasElement.querySelectorAll("[role='tab']");

      tabButtons?.forEach((tab) => {
        expect(tab.classList.contains("fr-tabs__tab--icon-left")).toBe(true);
      });
    });
  }}
/>

<Story
  name="Onglet actif initial (activeTabIndex)"
  args={{
    ...tabsArgs,
    activeTabIndex: 2,
  }}
  play={async ({ canvasElement, step }) => {
    await step("Le troisième onglet devrait être sélectionné par défaut", async () => {
      const tabButtons = canvasElement.querySelectorAll("[role='tab']");
      const thirdTab = tabButtons?.[2] as HTMLButtonElement;

      await expect(thirdTab?.getAttribute("aria-selected")).toBe("true");
    });

    await step("Les autres onglets ne devraient pas être sélectionnés", async () => {
      const tabButtons = canvasElement.querySelectorAll("[role='tab']");

      tabButtons?.forEach((tab, i) => {
        if (i !== 2) {
          expect(tab.getAttribute("aria-selected")).toBe("false");
        }
      });
    });

    await step("Le troisième panneau devrait être visible", async () => {
      const panels = canvasElement.querySelectorAll("[role='tabpanel']");
      const thirdPanel = panels?.[2] as HTMLDivElement;

      await expect(thirdPanel?.classList.contains("fr-tabs__panel--selected")).toBe(true);
    });
  }}
>
  {#snippet template(args: Args)}
    {@const props = tabsProps($state.snapshot(args))}
    <DsfrTabs
      tabs={props.tabs}
      ariaLabel="Exemple d'onglets avec onglet actif initial"
      activeTabIndex={args.activeTabIndex}
    />
  {/snippet}
</Story>

<Story
  name="Avec Slots"
  args={{ ...tabsArgs, hasIcon: false }}
  play={async ({ canvasElement, step }) => {
    await step("Le contenu personnalisé est rendu dans les panneaux", async () => {
      const panel = canvasElement.querySelector("[role='tabpanel']");

      await expect(panel).toHaveTextContent("Contenu de l'onglet");
    });
  }}
>
  {#snippet template(args: Args)}
    {#snippet libelleOnglet1()}
      {args.tabs[0].label}
      <span class="custom-tag selected">1</span>
    {/snippet}
    {#snippet contenuOnglet1()}
      <div class="container-avec-cadre">
        <p>
          <strong>
            Contenu de l'onglet <DsfrBadge label={1} type="accent" accent="green-archipel" />
          </strong>
        </p>
        <div class="card-container">
          {#each Array.from({ length: 10 }, (_, index) => index + 1) as cardNumber (cardNumber)}
            <DsfrCard
              title={`Intitulé de la carte ${cardNumber}`}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing, incididunt, ut labore et dolore magna aliqua. Vitae sapien pellentesque habitant morbi tristique senectus et"
              detailStart="détail (optionnel)"
              detailStartIcon="warning-fill"
              detailEnd="détail (optionnel)"
              detailEndIcon="warning-fill"
              markup="h3"
              actionMarkup="a"
              href="[URL - à modifier]"
              size="md"
              src="https://betagouv.github.io/lab-anssi-ui-kit/assets/placeholder.16x9-BgJU1mfU.png"
              alt="[À MODIFIER - vide ou texte alternatif de l'image]"
              imageRatio="default"
              variations="none"
              hasDescription
              enlarge
              horizontal
            />
          {/each}
        </div>

        <DsfrButton class="fr-mt-2w" size="sm" variant="secondary" label="Action de l'onglet 1" />
      </div>
    {/snippet}
    <DsfrTabs
      tabs={args.tabs.map((tab, i) =>
        i === 0 ? { ...tab, labelSnippet: libelleOnglet1, contentSnippet: contenuOnglet1 } : tab,
      )}
      ariaLabel="Exemple d'onglets avec Slots"
      hasIcon={args.hasIcon || undefined}
      ontabchanged={(e) => (_selectedTab = e.index)}
    />

    <style>
      .custom-tag {
        border: 1px solid white;
        display: inline-flex;
        align-items: center;
        border-radius: 50%;
        height: 1rem;
        width: 1rem;
        justify-content: center;
        font-size: 0.75rem;

        &.selected {
          background-color: var(--border-active-blue-france);
          color: white;
        }
      }

      .card-container {
        display: flex;
        gap: 2rem;
        flex-direction: column;
      }
    </style>
  {/snippet}
</Story>

<Story
  name="Avec snippets Svelte"
  args={{ ontabchanged: fn() }}
  play={async ({ args, canvasElement, step }) => {
    const [premierOnglet, secondOnglet] =
      canvasElement.querySelectorAll<HTMLButtonElement>("[role='tab']");
    const [premierPanneau, secondPanneau] =
      canvasElement.querySelectorAll<HTMLDivElement>("[role='tabpanel']");

    await step("Les snippets et les chaînes de caractères sont rendus", async () => {
      await expect(premierOnglet).toHaveTextContent("Contacts 3");
      await expect(premierPanneau.querySelector("input")).toBeInTheDocument();
      await expect(secondOnglet).toHaveTextContent("Présentation");
      await expect(secondPanneau).toHaveTextContent("Contenu HTML");
    });

    await step("Le contenu Svelte reste interactif après un changement d'onglet", async () => {
      const champ = premierPanneau.querySelector("input")!;
      await userEvent.type(champ, "Alice");
      await userEvent.click(secondOnglet);
      await expect(secondOnglet).toHaveAttribute("aria-selected", "true");
      await expect(secondPanneau).toHaveClass("fr-tabs__panel--selected");
      await expect(args.ontabchanged).toHaveBeenCalledWith({
        index: 1,
        tab: { id: "presentation", label: "Présentation", content: "<p>Contenu HTML</p>" },
      });
      await userEvent.click(premierOnglet);
      await expect(premierOnglet).toHaveAttribute("aria-selected", "true");
      await expect(champ).toHaveValue("Alice");
    });
  }}
>
  {#snippet template(args: Args)}
    {#snippet libelleContacts()}
      Contacts <span>3</span>
    {/snippet}
    {#snippet contenuContacts()}
      <label>Nom <input type="text" /></label>
    {/snippet}
    <DsfrTabs
      tabs={[
        {
          id: "contacts",
          label: "Contacts",
          content: "",
          labelSnippet: libelleContacts,
          contentSnippet: contenuContacts,
        },
        { id: "presentation", label: "Présentation", content: "<p>Contenu HTML</p>" },
      ]}
      ontabchanged={args.ontabchanged}
      ariaLabel="Exemple d'onglets avec snippets Svelte"
    />
  {/snippet}
</Story>
