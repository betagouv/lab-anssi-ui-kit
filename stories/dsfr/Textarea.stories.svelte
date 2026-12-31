<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    inputArgTypes,
    inputArgs,
  } from "@gouvfr/dsfr/src/dsfr/component/input/template/stories/input-arg-types.js";

  import DsfrTextarea from "$lib/dsfr/DsfrTextarea.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const args = { ...inputArgs, rows: 6 };

  const { Story } = defineMeta({
    title: "Composants/DSFR/Textarea",
    component: DsfrTextarea,
    argTypes: {
      ...inputArgTypes,
      status: {
        control: {
          type: "select",
          labels: {
            default: "Défaut",
            valid: "Succès",
            error: "Erreur",
            info: "Information",
          },
        },
        description: "Statut du message",
        options: ["default", "valid", "error", "info"],
        type: {
          value: "string",
        },
        table: { category: "message" },
      },
      labelSize: {
        control: "select",
        options: [undefined, "xs", "sm", "md", "lg", "xl", "lead"],
        description:
          "Applique une classe utilitaire de taille de texte DSFR (fr-text--xs à fr-text--xl, fr-text--lead) sur le label",
      },
      labelWeight: {
        control: "select",
        options: [undefined, "light", "regular", "bold", "heavy"],
        description:
          "Applique une classe utilitaire de graisse DSFR (fr-text--light à fr-text--heavy) sur le label",
      },
      onvaluechanged: {
        description:
          "Déclenché lors du changement de valeur du champ de saisie.<br>" + "`detail: string`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<string>" },
        },
        control: false,
      },
    },
    args,
    parameters: {
      actions: { handles: ["valuechanged"] },
      docs: {
        description: {
          component:
            "Les champs permettent à un utilisateur d'entrer du contenu et des données.<br/>[Voir la documentation du modèle sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/modeles/blocs-fonctionnels/adresse-electronique)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-textarea"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrTextarea>;
</script>

{#snippet template(args: Args)}
  <DsfrTextarea
    id={args.id}
    label={args.label}
    hideLabel={args.hideLabel}
    hint={args.hint}
    value={args.value}
    placeholder={args.placeholder}
    name={args.name}
    autocomplete={args.autocomplete}
    disabled={args.disabled}
    status={args.status}
    errorMessage={args.errorMessage}
    validMessage={args.validMessage}
    rows={args.rows}
    infoMessage={args.infoMessage}
    labelSize={args.labelSize}
    labelWeight={args.labelWeight}
  />
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    await step("Le label est affiché", async () => {
      const label = canvasElement.querySelector("label");

      await expect(label?.textContent?.trim()).toBe(args.label);
    });

    await step("La saisie met à jour la valeur", async () => {
      const textarea = canvasElement.querySelector("textarea.fr-input") as HTMLTextAreaElement;

      await userEvent.type(textarea, "Texte de test");

      await expect(textarea.value).toContain("Texte de test");
    });
  }}
/>
