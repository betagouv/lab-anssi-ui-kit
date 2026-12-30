<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    checkboxesGroupArgs,
    checkboxesGroupArgTypes,
  } from "@gouvfr/dsfr/src/dsfr/component/checkbox/template/stories/checkboxes-group-arg-types.js";

  import DsfrCheckboxesGroup from "$lib/dsfr/DsfrCheckboxesGroup.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const checkboxes3 = [
    { id: "chk1", value: "valeur1", label: "Checkbox 1" },
    { id: "chk2", value: "valeur2", label: "Checkbox 2" },
    { id: "chk3", value: "valeur3", label: "Checkbox 3" },
  ];

  const checkboxes3WithHint = [
    { id: "chk1", value: "valeur1", label: "Checkbox 1", hint: "Texte additionnel" },
    { id: "chk2", value: "valeur2", label: "Checkbox 2", hint: "Texte additionnel" },
    { id: "chk3", value: "valeur3", label: "Checkbox 3", hint: "Texte additionnel" },
  ];

  const checkboxes2 = [
    { id: "chk1", value: "valeur1", label: "Checkbox 1" },
    { id: "chk2", value: "valeur2", label: "Checkbox 2" },
  ];

  const args = {
    ...checkboxesGroupArgs,
    checkboxes: [
      {
        id: "chk1",
        value: "valeur1",
        label: "Checkbox 1",
      },
      {
        id: "chk2",
        value: "valeur2",
        label: "Checkbox 2",
        hint: "Aide additionnelle",
      },
      {
        id: "chk3",
        value: "valeur3",
        label: "Checkbox 3",
      },
    ],
  };

  const { Story } = defineMeta({
    title: "Composants/DSFR/Checkboxes Group",
    component: DsfrCheckboxesGroup,
    argTypes: {
      ...checkboxesGroupArgTypes,
      legendSize: {
        control: "select",
        options: [undefined, "xs", "sm", "md", "lg", "xl", "lead"],
        description:
          "Applique une classe utilitaire de taille de texte DSFR (fr-text--xs à fr-text--xl, fr-text--lead) sur la légende",
      },
      legendWeight: {
        control: "select",
        options: [undefined, "light", "regular", "bold", "heavy"],
        description:
          "Applique une classe utilitaire de graisse DSFR (fr-text--light à fr-text--heavy) sur la légende",
      },
      onvalueschanged: {
        description:
          "Déclenché lors du changement des valeurs sélectionnées.<br>" + "`detail: string[]`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<string[]>" },
        },
        control: false,
      },
    },
    args,
    parameters: {
      actions: { handles: ["valueschanged"] },
      docs: {
        description: {
          component:
            "La case à cocher permet à l’utilisateur de sélectionner une ou plusieurs options dans une liste. Elle est utilisée pour effectuer des sélections multiples (de 0 à N éléments), ou bien pour permettre un choix binaire, lorsque l’utilisateur peut sélectionner ou désélectionner une seule option.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/case-a-cocher)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-checkboxes-group"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrCheckboxesGroup>;
</script>

{#snippet template(args: Args)}
  <DsfrCheckboxesGroup
    id={args.id}
    legend={args.legend}
    checkboxes={args.checkboxes}
    hint={args.hint}
    size={args.size}
    inline={args.inline || undefined}
    disabled={args.disabled || undefined}
    values={args.values}
    status={args.status}
    errorMessage={args.errorMessage}
    validMessage={args.validMessage}
    legendSize={args.legendSize}
    legendWeight={args.legendWeight}
  ></DsfrCheckboxesGroup>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-fieldset");

    await step("La légende est affichée avec le bon texte", async () => {
      const legend = el?.querySelector("legend.fr-fieldset__legend");

      await expect(legend).toBeTruthy();
      await expect(legend?.textContent?.trim()).toContain(args.legend);
    });

    await step("Le bon nombre de checkboxes est rendu avec les bons labels", async () => {
      const checkboxesData =
        (args as unknown as { checkboxes: { label: string }[] }).checkboxes ?? [];
      const inputs = el?.querySelectorAll("input[type='checkbox']");

      await expect(inputs?.length).toBe(checkboxesData.length);

      const labels = el?.querySelectorAll("label.fr-label");

      for (let i = 0; i < checkboxesData.length; i++) {
        await expect(labels?.[i]?.textContent?.trim()).toContain(checkboxesData[i].label);
      }
    });

    await step("Cocher une checkbox met à jour son état", async () => {
      const firstCheckbox = el?.querySelector("input[type='checkbox']") as HTMLInputElement;

      await userEvent.click(firstCheckbox);

      await expect(firstCheckbox.checked).toBe(true);
    });

    await step("Cliquer à nouveau décoche la checkbox", async () => {
      const firstCheckbox = el?.querySelector("input[type='checkbox']") as HTMLInputElement;

      await userEvent.click(firstCheckbox);

      await expect(firstCheckbox.checked).toBe(false);
    });
  }}
/>

<Story
  name="Texte d'aide de la légende"
  args={{ ...args, hint: "Texte de description additionnel", checkboxes: checkboxes3 }}
/>

<Story name="Texte d'aide des checkboxes" args={{ ...args, checkboxes: checkboxes3WithHint }} />

<Story name="En ligne" args={{ ...args, inline: true, checkboxes: checkboxes2 }} />

<Story name="Taille MD" args={{ ...args, size: "md", checkboxes: checkboxes3 }} />

<Story name="Taille SM" args={{ ...args, size: "sm", checkboxes: checkboxes3 }} />

<Story
  name="Désactivé"
  args={{ ...args, disabled: true, checkboxes: checkboxes3 }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-fieldset");

    await step("Le fieldset est désactivé", async () => {
      await expect((el as HTMLFieldSetElement)?.disabled).toBe(true);
    });
  }}
/>

<Story
  name="Erreur"
  args={{ ...args, status: "error", checkboxes: checkboxes3 }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-fieldset");

    await step("Le fieldset a la classe de statut correspondante", async () => {
      await expect(el?.classList.contains(`fr-fieldset--${args.status}`)).toBe(true);
    });

    await step("Le message d'erreur est affiché", async () => {
      const message = el?.querySelector(`.fr-message--${args.status}`);

      await expect(message).toBeTruthy();
    });
  }}
/>

<Story name="Succès" args={{ ...args, status: "valid", checkboxes: checkboxes3 }} />
