<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, waitFor } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import DsfrTabnav from "$lib/dsfr/DsfrTabnav.svelte";
  import DsfrBadge from "$lib/dsfr/DsfrBadge.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const defaultLinks = [
    { label: "Présentation", href: "#presentation", current: true },
    { label: "Design", href: "#design" },
    { label: "Code", href: "#code" },
    { label: "Accessibilité", href: "#accessibilite" },
  ];

  const { Story } = defineMeta({
    title: "Composants/DSFR/Tabnav",
    component: DsfrTabnav,
    args: {
      links: defaultLinks,
      ariaLabel: "Navigation tertiaire",
    },
    argTypes: {
      links: {
        description:
          "Liste des liens de navigation. Chaque lien possède un `label`, un `href` et optionnellement `current: true` pour indiquer la page active.",
        control: { type: "object" },
        table: {
          type: {
            summary: "Array<{ label: string; href: string; current?: boolean }>",
          },
        },
      },
      ariaLabel: {
        description: "Valeur de l'attribut `aria-label` sur l'élément `<nav>`.",
        control: { type: "text" },
        table: { type: { summary: "string" } },
      },
      centered: {
        description:
          "Si `true`, la barre de navigation se réduit à la taille de son contenu et est centrée dans son conteneur.",
        control: { type: "boolean" },
        table: { type: { summary: "boolean" } },
      },
      routerMode: {
        description:
          "Si `true`, le clic sur un lien n'entraîne pas de navigation native. " +
          "L'événement `linkclicked` est émis dans tous les cas.",
        control: { type: "boolean" },
        table: { type: { summary: "boolean" } },
      },
      activeIndex: {
        description:
          "Index du lien actif. Prend le dessus sur `links[i].current` si fourni. " +
          "Permet un contrôle externe sans reconstruire le tableau `links`.",
        control: { type: "number" },
        table: { type: { summary: "number" } },
      },
      onlinkclicked: {
        description:
          "Déclenché au clic sur un lien de navigation.<br>" +
          "`detail: { index: number, link: { label, href, current? } }`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<{ index: number, link: TabnavLink }>" },
        },
        control: false,
      },
      "link-n": {
        name: "link-{n}",
        description:
          "Slot dynamique pour personnaliser le contenu du lien n (ex&nbsp;: `link-1`, `link-2`…). " +
          "Remplace le `label` par défaut pour ce lien.",
        table: {
          category: "Slots",
          type: { summary: "HTMLElement" },
        },
        control: false,
      },
    },
    parameters: {
      actions: { handles: ["linkclicked"] },
      docs: {
        description: {
          component:
            "Le composant onglet permet aux utilisateurs de naviguer dans différentes sections de contenu au sein d’une même page.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/onglet)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-tabnav"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrTabnav>;
</script>

{#snippet template(args: Args)}
  <DsfrTabnav
    links={args.links}
    ariaLabel={args.ariaLabel}
    centered={args.centered || undefined}
    routerMode={args.routerMode || undefined}
    activeIndex={args.activeIndex}
  ></DsfrTabnav>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tabnav");
    const { ariaLabel } = args as unknown as { ariaLabel: string };

    await step("La navigation a le bon aria-label", async () => {
      await expect(el?.getAttribute("aria-label")).toBe(ariaLabel);
    });

    await step("Les liens correspondent aux données", async () => {
      const links = el?.querySelectorAll(".fr-tabnav__link");

      await expect(links?.length).toBe(args.links.length);
    });

    await step("Le lien actif correspond au premier lien", async () => {
      const activeLink = el?.querySelector(".fr-tabnav__link[aria-current='page']");

      await expect(activeLink?.textContent?.trim()).toBe(args.links[0].label);
    });
  }}
/>

<Story
  name="Deuxième lien actif"
  args={{
    links: [
      { label: "Présentation", href: "#presentation" },
      { label: "Design", href: "#design", current: true },
      { label: "Code", href: "#code" },
      { label: "Accessibilité", href: "#accessibilite" },
    ],
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tabnav");
    const activeIndex = args.links.findIndex((l) => l.current);

    await step("Le lien actif correspond au lien marqué current", async () => {
      const activeLink = el?.querySelector(".fr-tabnav__link[aria-current='page']");

      await expect(activeLink?.textContent?.trim()).toBe(args.links[activeIndex].label);
    });
  }}
/>

<Story
  name="Centré"
  args={{
    centered: true,
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tabnav");

    await step("La classe de centrage est appliquée", async () => {
      await expect(el?.classList.contains("fr-tabnav--centered")).toBe(true);
    });
  }}
/>

<Story
  name="Nombreux liens"
  args={{
    links: [
      { label: "Vue d'ensemble", href: "#overview", current: true },
      { label: "Démarrage rapide", href: "#quickstart" },
      { label: "Configuration", href: "#configuration" },
      { label: "Composants", href: "#composants" },
      { label: "Accessibilité", href: "#accessibilite" },
      { label: "Changelog", href: "#changelog" },
    ],
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tabnav");

    await step("Tous les liens sont affichés", async () => {
      const links = el?.querySelectorAll(".fr-tabnav__link");

      await expect(links?.length).toBe(args.links.length);
    });
  }}
/>

<Story
  name="Contrôle externe"
  args={{ activeIndex: 2 }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tabnav");
    const activeIdx = (args as unknown as { activeIndex: number }).activeIndex;

    await step("Le lien actif correspond à l'index externe", async () => {
      const activeLink = el?.querySelector(".fr-tabnav__link[aria-current='page']");

      await expect(activeLink?.textContent?.trim()).toBe(args.links[activeIdx].label);
    });
  }}
/>

<Story
  name="Mode routeur"
  args={{ routerMode: true }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tabnav");

    await step("Le clic sur un lien inactif change le lien actif", async () => {
      const inactiveLink = el?.querySelector(
        ".fr-tabnav__link:not([aria-current='page'])",
      ) as HTMLElement;
      const inactiveLinkLabel = inactiveLink?.textContent?.trim();
      inactiveLink?.click();

      await waitFor(() => {
        const newActiveLink = el?.querySelector(".fr-tabnav__link[aria-current='page']");
        expect(newActiveLink?.textContent?.trim()).toBe(inactiveLinkLabel);
      });
    });
  }}
>
  {#snippet template(args: Args)}
    <DsfrTabnav
      links={args.links}
      ariaLabel={args.ariaLabel}
      routerMode
      onlinkclicked={({ index }) => {
        args.links = args.links.map((l, i) => ({ ...l, current: i === index }));
      }}
    ></DsfrTabnav>

    <p style="margin-top: 1rem; font-style: italic; color: var(--text-mention-grey);">
      Navigation simulée — aucun rechargement de page. Page active : <strong>
        {args.links.find((l) => l.current)?.label} - {args.links.find((l) => l.current)?.href}
      </strong>
    </p>
  {/snippet}
</Story>

<Story name="Avec Slots">
  {#snippet template(args: Args)}
    <DsfrTabnav
      links={args.links}
      ariaLabel={args.ariaLabel}
      routerMode
      onlinkclicked={({ index }) => {
        args.links.forEach((l) => (l.current = false));
        args.links[index].current = true;
      }}
    >
      <span slot="link-2" class="custom-link">
        Design
        <DsfrBadge label="3" type="status" status="error" size="sm" />
      </span>

      <span slot="link-3" class="custom-link">
        Code
        <DsfrBadge label="Nouveau" type="accent" accent="green-archipel" size="sm" />
      </span>
    </DsfrTabnav>

    <style>
      .custom-link {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
    </style>
  {/snippet}
</Story>
