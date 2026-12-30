<script module lang="ts">
  import { expect } from "storybook/test";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";
  import BandeauPage from "$lib/composants/BandeauPage.svelte";
  import DsfrButtonsGroup from "$lib/dsfr/DsfrButtonsGroup.svelte";

  const { Story } = defineMeta({
    title: "Composants/Lab ANSSI/Bandeau page",
    component: BandeauPage,
    tags: ["Avec slots"],
    argTypes: {
      type: {
        description: "Type du bandeau",
        control: { type: "select" },
        options: ["simple", "fiche"],
      },
      theme: {
        description: "Thème du bandeau",
        control: { type: "select" },
        options: ["clair", "sombre"],
      },
      inverse: { table: { disable: true } },
      simple: { table: { disable: true } },
      ficheCatalogue: { table: { disable: true } },
      avecBadges: { table: { disable: true } },
      boutons: { table: { disable: true } },
      badges: { table: { disable: true } },
      slotBadgesgroup: {
        name: "badgesgroup",
        description: "Groupe de badges",
        control: false,
        table: { category: "Slots" },
      },
      slotButtonsgroup: {
        name: "buttonsgroup",
        description: "Boutons ou liens",
        control: false,
        table: { category: "Slots" },
      },
      slotMedia: {
        name: "media",
        description: "Contenu media",
        control: false,
        table: { category: "Slots" },
      },
    },
    args: {
      titre: "Titre lorem ipsum",
      baliseTitre: "h1",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt felis in velit semper euismod.",
      mention: "",
      urlImage: "./images/hero-placeholder.jpg",
      sansImage: false,
      boutons: [
        { label: "Libellé", kind: "inverted-primary" },
        { label: "Libellé", kind: "inverted-secondary" },
      ],
      liensFilAriane: [
        { id: "segment-0", label: "Accueil", href: "/#" },
        { id: "segment-1", label: "Page N2", href: "#" },
        { id: "segment-2", label: "Page N3", href: "#" },
        { id: "segment-3", label: "Page en cours", href: "#" },
      ],
      avecBadges: false,
      badges: [
        {
          label: "Libellé",
          accent: "purple-glycine",
          hasIcon: false,
          hasNoIcon: false,
          ellipsis: false,
        },
      ],
    },
  });

  type Args = ComponentProps<BandeauPage>;

  const boutonsThemeClair = [
    { label: "Libellé", kind: "primary" },
    { label: "Libellé", kind: "secondary" },
  ];
</script>

<Story name="Par défaut">
  {#snippet template(args: Args)}
    <BandeauPage {...args}>
      <div slot="buttonsgroup">
        <DsfrButtonsGroup
          buttons={args.theme === "clair" ? boutonsThemeClair : args.boutons || []}
          inline="md"
        />
      </div>
    </BandeauPage>
  {/snippet}
</Story>

<Story name="Simple" args={{ type: "simple" }} />
<Story name="Avec un groupe de badges" args={{ avecBadges: true }} />
<Story name="Thème Clair (avec Fil d'Ariane)" args={{ theme: "clair", avecFilAriane: true }} />
<Story name="Simple (avec Fil d'Ariane)" args={{ type: "simple", avecFilAriane: true }} />
<Story name="Fiche catalogue (avec Fil d'Ariane)" args={{ type: "fiche", avecFilAriane: true }} />

<Story
  name="Avec Fil d'Ariane"
  args={{ avecFilAriane: true }}
  play={async ({ args, canvasElement, step }) => {
    await step("Le fil d'Ariane est affiché", async () => {
      const button = canvasElement.querySelector("button");
      await expect(button?.textContent?.trim()).toBe("Voir le fil d'Ariane");
    });

    await step("Les liens du fil d'Ariane correspondent aux args", async () => {
      const links = canvasElement.querySelectorAll("nav a");
      const segments = args.liensFilAriane ?? [];
      await expect(links?.length).toBe(segments.length);

      for (let i = 0; i < segments.length; i++) {
        await expect(links?.[i]?.textContent?.trim()).toBe(segments[i].label);

        if (i < segments.length - 1) {
          await expect(links?.[i]?.getAttribute("href")).toBe(segments[i].href);
        } else {
          await expect(links?.[i]?.getAttribute("aria-current")).toBe("page");
        }
      }
    });
  }}
/>

<Story
  name="Avec une mention"
  args={{ mention: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }}
  play={async ({ args, canvasElement, step }) => {
    await step("La mention est affichée", async () => {
      const paragraphs = canvasElement.querySelectorAll("p");
      const mention = Array.from(paragraphs).find((p) => p.textContent?.includes(args.mention));
      await expect(mention).toBeTruthy();
    });
  }}
/>

<Story
  name="Thème Clair"
  args={{ theme: "clair" }}
  play={async ({ canvasElement, step }) => {
    await step("Le thème clair est appliqué", async () => {
      const section = canvasElement.querySelector("section");
      await expect(section?.classList.contains("lab-anssi-bandeau-page--clair")).toBe(true);
    });
  }}
/>

<Story name="Thème Clair avec une couleur de fond personnalisée" args={{ theme: "clair" }} />

<Story name="Avec usage des slots" />
