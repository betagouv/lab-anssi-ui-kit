<script module lang="ts">
  import { expect, userEvent } from "storybook/test";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import FiltresCatalogue from "$lib/composants/FiltresCatalogue.svelte";

  import Success from "@gouvfr/dsfr/dist/artwork/pictograms/system/success.svg?raw";

  const elementsParDefautAvecDescription = [
    {
      libelle: "Libellé",
      valeur: "category1",
      icone: Success,
      description: "Lorem ipsum dolor sit amet.",
    },
    {
      libelle: "Libellé",
      valeur: "category2",
      icone: Success,
      description: "Lorem ipsum dolor sit amet.",
    },
    {
      libelle: "Libellé",
      valeur: "category3",
      icone: Success,
      description: "Lorem ipsum dolor sit amet.",
    },
    {
      libelle: "Libellé",
      valeur: "category4",
      icone: Success,
      description: "Lorem ipsum dolor sit amet.",
    },
    {
      libelle: "Libellé",
      valeur: "category5",
      icone: Success,
      description: "Lorem ipsum dolor sit amet.",
    },
  ];

  const elementsParDefautSansDescription = elementsParDefautAvecDescription.map(
    ({ description: _description, ...rest }) => rest,
  );

  const elementsLiens = elementsParDefautSansDescription.map((element) => ({
    ...element,
    href: `#${element.valeur}`,
  }));

  const { Story } = defineMeta({
    title: "Composants/Lab ANSSI/Filtres catalogue",
    component: FiltresCatalogue,
    args: {
      elements: elementsParDefautSansDescription,
      legende: "Filtrer par catégorie",
    },
    argTypes: {
      onvaleurachangee: {
        description: "Déclenché lors du changement d'élément actif.<br>" + "`detail: string`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<string>" },
        },
        control: false,
      },
      filtres: {
        table: { category: "❌ Déprécié" },
        description: "**Déprécié** — Utiliser `elements` à la place.",
      },
      valeur: {
        table: { category: "❌ Déprécié" },
        description: "**Déprécié** — Utiliser `elementActif` à la place.",
      },
    },
    parameters: {
      actions: { handles: ["valeurachangee"] },
    },
    render: template,
  });

  type Args = ComponentProps<FiltresCatalogue>;
</script>

{#snippet template(args: Args)}
  <FiltresCatalogue
    elements={args.elements}
    horizontal={args.horizontal || undefined}
    elementActif={args.elementActif}
    type={args.type}
    legende={args.legende}
  ></FiltresCatalogue>
{/snippet}

<Story
  name="Par défaut (type 'Filtres')"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector("[class*=filtres]");
    const elements = args.elements ?? [];

    await step("Le composant est rendu", async () => {
      await expect(el).toBeTruthy();
    });

    await step("Les filtres sont affichés avec leurs libellés", async () => {
      const labels = el?.querySelectorAll("label");

      await expect(labels?.length).toBe(elements.length);

      for (let i = 0; i < elements.length; i++) {
        await expect(labels?.[i]?.textContent).toContain(elements[i].libelle);
      }
    });

    await step("Le clic sur un filtre sélectionne l'élément correspondant", async () => {
      const labels = el?.querySelectorAll("label");

      await userEvent.click(labels![1]);
    });

    await step("Le filtre cliqué est sélectionné", async () => {
      const inputs = el?.querySelectorAll<HTMLInputElement>("input[type='radio']");

      await expect(inputs?.[1]?.checked).toBe(true);
    });
  }}
/>

<Story name="Avec Description" args={{ elements: elementsParDefautAvecDescription }} />

<Story
  name="Type Liens"
  args={{ type: "liens", elements: elementsLiens, elementActif: "category1" }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector("[class*=filtres]");
    const elements = args.elements ?? [];

    await step("Le composant est rendu", async () => {
      await expect(el).toBeTruthy();
    });

    await step("Les éléments sont affichés comme des liens", async () => {
      const liens = el?.querySelectorAll(".lab-anssi-filtres__lien");

      await expect(liens?.length).toBe(elements.length);

      for (let i = 0; i < elements.length; i++) {
        await expect(liens?.[i]?.textContent).toContain(elements[i].libelle);
      }
    });

    await step("Aucun input radio n'est présent", async () => {
      const inputs = el?.querySelectorAll("input[type='radio']");

      await expect(inputs?.length).toBe(0);
    });

    await step("Le lien actif a l'attribut aria-current", async () => {
      const lienActif = el?.querySelector(".lab-anssi-filtres__lien[aria-current='page']");

      await expect(lienActif).toBeTruthy();
      await expect(lienActif?.textContent).toContain(elements[0].libelle);
    });

    await step("L'élément actif a la classe 'actif'", async () => {
      const elementActif = el?.querySelector(".lab-anssi-filtres__element.actif");

      await expect(elementActif).toBeTruthy();
    });
  }}
/>
