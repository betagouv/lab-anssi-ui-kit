<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, fn, userEvent, waitFor } from "storybook/test";
  import { type ComponentProps } from "svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  import DsfrCombobox from "$lib/dsfr/DsfrCombobox.svelte";

  const defaultOptions = [
    { value: "1", label: "Option 1" },
    { value: "2", label: "Option 2" },
    { value: "3", label: "Option 3" },
    { value: "4", label: "Option 4" },
    { value: "5", label: "Option 5" },
    { value: "6", label: "Option 6" },
    { value: "7", label: "Option 7" },
    { value: "8", label: "Option 8" },
  ];

  const groupedOptions = [
    {
      legend: "Groupe 1",
      options: [
        { value: "g1-1", label: "Option 1.1" },
        { value: "g1-2", label: "Option 1.2" },
        { value: "g1-3", label: "Option 1.3" },
      ],
    },
    {
      legend: "Groupe 2",
      options: [
        { value: "g2-1", label: "Option 2.1" },
        { value: "g2-2", label: "Option 2.2" },
        { value: "g2-3", label: "Option 2.3" },
      ],
    },
  ];

  const selectAllTestGroups = [
    {
      legend: "Région Nord",
      options: [
        { value: "nord-1", label: "Lille" },
        { value: "nord-2", label: "Amiens" },
        { value: "nord-3", label: "Calais", disabled: true },
      ],
    },
    {
      legend: "Région Sud",
      options: [
        { value: "sud-1", label: "Marseille" },
        { value: "sud-2", label: "Nice" },
        { value: "sud-3", label: "Toulon" },
      ],
    },
  ];

  const groupedOptionsWithHints = [
    {
      legend: "Fruits",
      hint: "Choisissez parmi les fruits disponibles",
      options: [
        { value: "pomme", label: "Pomme" },
        { value: "poire", label: "Poire" },
        { value: "banane", label: "Banane" },
      ],
    },
    {
      legend: "Légumes",
      hint: "Choisissez parmi les légumes disponibles",
      options: [
        { value: "carotte", label: "Carotte" },
        { value: "tomate", label: "Tomate" },
        { value: "courgette", label: "Courgette" },
      ],
    },
  ];

  const villesDeFrance = [
    "Paris",
    "Marseille",
    "Lyon",
    "Toulouse",
    "Nice",
    "Nantes",
    "Montpellier",
    "Strasbourg",
    "Bordeaux",
    "Lille",
    "Rennes",
    "Reims",
    "Saint-Étienne",
    "Toulon",
    "Le Havre",
    "Grenoble",
    "Dijon",
    "Angers",
    "Nîmes",
    "Villeurbanne",
    "Clermont-Ferrand",
    "Le Mans",
    "Aix-en-Provence",
    "Brest",
    "Tours",
    "Amiens",
    "Limoges",
    "Annecy",
    "Perpignan",
    "Boulogne-Billancourt",
    "Metz",
    "Besançon",
    "Orléans",
    "Rouen",
    "Mulhouse",
    "Caen",
    "Nancy",
    "Saint-Denis",
    "Argenteuil",
    "Montreuil",
    "Roubaix",
    "Tourcoing",
    "Dunkerque",
    "Avignon",
    "Nanterre",
    "Poitiers",
    "Créteil",
    "Versailles",
    "Pau",
    "Colombes",
    "Aubervilliers",
    "Asnières-sur-Seine",
    "Vitry-sur-Seine",
    "Aulnay-sous-Bois",
    "Rueil-Malmaison",
    "Saint-Maur-des-Fossés",
    "Antibes",
    "Calais",
    "Champigny-sur-Marne",
    "La Rochelle",
    "Béziers",
    "Cannes",
    "Saint-Nazaire",
    "Colmar",
    "Drancy",
    "Mérignac",
    "Ajaccio",
    "Bourges",
    "Issy-les-Moulineaux",
    "Levallois-Perret",
    "Quimper",
    "Valence",
    "Troyes",
    "Neuilly-sur-Seine",
    "Antony",
    "La Seyne-sur-Mer",
    "Clichy",
    "Lorient",
    "Sarcelles",
    "Pessac",
    "Ivry-sur-Seine",
    "Chambéry",
    "Niort",
    "Villenave-d'Ornon",
    "Hyères",
    "Cholet",
    "Beauvais",
    "Épinay-sur-Seine",
    "Meaux",
    "Bayonne",
    "Châteauroux",
    "Charleville-Mézières",
    "Saint-Brieuc",
    "Blois",
    "Cagnes-sur-Mer",
    "Vannes",
    "La Roche-sur-Yon",
    "Arles",
    "Tarbes",
    "Albi",
  ];

  const villesOptionGroups = [
    {
      legend: "Île-de-France",
      options: villesDeFrance
        .filter((v) =>
          [
            "Paris",
            "Boulogne-Billancourt",
            "Saint-Denis",
            "Argenteuil",
            "Montreuil",
            "Nanterre",
            "Créteil",
            "Versailles",
            "Colombes",
            "Aubervilliers",
            "Asnières-sur-Seine",
            "Vitry-sur-Seine",
            "Aulnay-sous-Bois",
            "Rueil-Malmaison",
            "Saint-Maur-des-Fossés",
            "Champigny-sur-Marne",
            "Drancy",
            "Issy-les-Moulineaux",
            "Levallois-Perret",
            "Neuilly-sur-Seine",
            "Antony",
            "Clichy",
            "Sarcelles",
            "Ivry-sur-Seine",
            "Épinay-sur-Seine",
            "Meaux",
          ].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Auvergne-Rhône-Alpes",
      options: villesDeFrance
        .filter((v) =>
          [
            "Lyon",
            "Grenoble",
            "Saint-Étienne",
            "Villeurbanne",
            "Clermont-Ferrand",
            "Annecy",
            "Valence",
            "Chambéry",
            "Cholet",
          ].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Provence-Alpes-Côte d'Azur",
      options: villesDeFrance
        .filter((v) =>
          [
            "Marseille",
            "Nice",
            "Toulon",
            "Aix-en-Provence",
            "Avignon",
            "Antibes",
            "Cannes",
            "La Seyne-sur-Mer",
            "Hyères",
            "Cagnes-sur-Mer",
            "Arles",
          ].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Nouvelle-Aquitaine",
      options: villesDeFrance
        .filter((v) =>
          [
            "Bordeaux",
            "Limoges",
            "Poitiers",
            "Pau",
            "La Rochelle",
            "Mérignac",
            "Pessac",
            "Niort",
            "Villenave-d'Ornon",
            "Bayonne",
          ].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Occitanie",
      options: villesDeFrance
        .filter((v) =>
          ["Toulouse", "Montpellier", "Nîmes", "Perpignan", "Béziers", "Tarbes", "Albi"].includes(
            v,
          ),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Hauts-de-France",
      options: villesDeFrance
        .filter((v) =>
          [
            "Lille",
            "Amiens",
            "Roubaix",
            "Tourcoing",
            "Dunkerque",
            "Calais",
            "Beauvais",
            "Charleville-Mézières",
          ].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Grand Est",
      options: villesDeFrance
        .filter((v) =>
          ["Strasbourg", "Reims", "Metz", "Mulhouse", "Nancy", "Colmar", "Troyes"].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Pays de la Loire",
      options: villesDeFrance
        .filter((v) =>
          ["Nantes", "Angers", "Le Mans", "Saint-Nazaire", "La Roche-sur-Yon"].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Bretagne",
      options: villesDeFrance
        .filter((v) =>
          ["Rennes", "Brest", "Lorient", "Quimper", "Saint-Brieuc", "Vannes"].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Normandie",
      options: villesDeFrance
        .filter((v) => ["Rouen", "Le Havre", "Caen"].includes(v))
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
    {
      legend: "Autres régions",
      options: villesDeFrance
        .filter((v) =>
          [
            "Dijon",
            "Besançon",
            "Orléans",
            "Tours",
            "Bourges",
            "Ajaccio",
            "Châteauroux",
            "Blois",
          ].includes(v),
        )
        .map((v) => ({ value: v.toLowerCase().replace(/\s+/g, "-"), label: v })),
    },
  ];

  const { Story } = defineMeta({
    title: "Composants/DSFR/Combobox",
    component: DsfrCombobox,
    argTypes: {
      id: {
        control: "text",
        description: "Attribut id de la liste déroulante riche",
      },
      label: {
        control: "text",
        description: "Libellé de la liste déroulante riche",
      },
      hideLabel: {
        control: "boolean",
        description: "Permet de masquer le label",
      },
      hint: {
        control: "text",
        description: "Texte additionnel sous le libellé",
      },
      placeholder: {
        control: "text",
        description: "Texte avant sélection d'une option",
      },
      multiple: {
        control: "boolean",
        description: "Active le mode sélection multiple",
      },
      searchable: {
        control: "boolean",
        description: "Active le champ de recherche dans la liste",
      },
      selectAllButton: {
        control: "boolean",
        description: "Affiche le bouton « Tout sélectionner » (mode multiple uniquement)",
      },
      disabled: {
        control: "boolean",
        description: "Désactive la liste déroulante riche",
      },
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
        table: { category: "message" },
      },
      errorMessage: {
        control: "text",
        description: "Texte du message d'erreur",
        table: { category: "message" },
      },
      validMessage: {
        control: "text",
        description: "Texte du message de succès",
        table: { category: "message" },
      },
      infoMessage: {
        control: "text",
        description: "Texte du message d'information",
        table: { category: "message" },
      },
      labelSize: {
        control: "select",
        options: [undefined, "xs", "sm", "md", "lg", "xl", "lead"],
        description: "Applique une classe utilitaire de taille de texte DSFR sur le label",
      },
      labelWeight: {
        control: "select",
        options: [undefined, "light", "regular", "bold", "heavy"],
        description: "Applique une classe utilitaire de graisse DSFR sur le label",
      },
      onvaluechanged: {
        description:
          "Déclenché lors du changement de valeur (mode simple).<br>" + "`detail: string`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<string>" },
        },
        control: false,
      },
      onvalueschanged: {
        description:
          "Déclenché lors du changement de valeurs (mode multiple).<br>" + "`detail: string[]`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<string[]>" },
        },
        control: false,
      },
      slotSearch: {
        name: "search",
        description:
          "Champ de recherche personnalisé (remplace le DsfrInput par défaut). Visible uniquement si `searchable` est activé.",
        control: false,
        table: { category: "Slots" },
      },
      slotOptions: {
        name: "options",
        description:
          "Contenu personnalisé de la liste d'options (remplace le rendu automatique des groupes d'options)",
        control: false,
        table: { category: "Slots" },
      },
      slotMessagesGroup: {
        name: "messages-group",
        description: "Messages personnalisés (remplace le DsfrMessagesGroup par défaut)",
        control: false,
        table: { category: "Slots" },
      },
    },
    args: {
      id: "combobox-1",
      label: "Libellé",
      placeholder: "Sélectionner une option",
      searchable: true,
      status: "default",
      optionGroups: [{ options: defaultOptions }],
      onvaluechanged: fn(),
      onvalueschanged: fn(),
    },
    parameters: {
      docs: {
        description: {
          component:
            "La liste déroulante riche fournit une liste d'options parmi lesquelles l'utilisateur peut en choisir une ou plusieurs. Elle permet de faire une recherche ou un filtrage dans cette liste d'options.<br/><br/>Ce composant est une déclinaison enrichie de la liste déroulante (select) native, avec support de la sélection multiple, de la recherche et du regroupement d'options.",
        },
        source: {
          transform: webComponentSourceCode("dsfr-combobox"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrCombobox>;
</script>

{#snippet template(args: Args)}
  <DsfrCombobox
    id={args.id}
    label={args.label}
    hideLabel={args.hideLabel || undefined}
    hint={args.hint}
    placeholder={args.placeholder}
    multiple={args.multiple || undefined}
    searchable={args.searchable}
    selectAllButton={args.selectAllButton || undefined}
    optionGroups={args.optionGroups}
    value={args.value}
    values={args.values}
    disabled={args.disabled || undefined}
    status={args.status}
    errorMessage={args.errorMessage}
    validMessage={args.validMessage}
    infoMessage={args.infoMessage}
    name={args.name}
    form={args.form}
    required={args.required || undefined}
    labelSize={args.labelSize}
    labelWeight={args.labelWeight}
    onvaluechanged={(value) => args.onvaluechanged?.(value)}
    onvalueschanged={(values) => args.onvalueschanged?.(values)}
  ></DsfrCombobox>
{/snippet}

<Story
  name="Par défaut (Sélection unique)"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");
    const optionGroups =
      (args as unknown as { optionGroups: { options: { value: string; label: string }[] }[] })
        .optionGroups ?? [];
    const allOptions = optionGroups.flatMap((g) => g.options);

    await step("Le label est affiché", async () => {
      const label = el?.querySelector("label.fr-label");

      await expect(label?.textContent).toContain(args.label);
    });

    await step("Le bouton affiche le placeholder", async () => {
      const buttonText = el?.querySelector(".fr-combobox__button-text");

      await expect(buttonText?.textContent).toContain(args.placeholder);
    });

    await step("Un clic sur le bouton ouvre le panel", async () => {
      const button = el?.querySelector(".fr-combobox__button") as HTMLButtonElement;

      await userEvent.click(button);

      await expect(button.getAttribute("aria-expanded")).toBe("true");
    });

    await step("Les options radio sont rendues", async () => {
      const radios = el?.querySelectorAll(".fr-radio-group input");

      await expect(radios?.length).toBe(allOptions.length);
    });

    await step("Un clic sur un radio le sélectionne", async () => {
      const secondRadio = el?.querySelectorAll(".fr-radio-group input")[1] as HTMLInputElement;

      await userEvent.click(secondRadio);

      await expect(secondRadio.checked).toBe(true);
    });
  }}
/>

<Story
  name="Avec texte de description"
  args={{ hint: "Texte de description additionnel" }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");

    await step("Le texte d’aide est affiché", async () => {
      const hint = el?.querySelector(".fr-hint-text");

      await expect(hint?.textContent?.trim()).toBe((args as unknown as { hint: string }).hint);
    });
  }}
/>

<Story
  name="Sélection multiple"
  args={{
    id: "combobox-multiple",
    multiple: true,
    selectAllButton: true,
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");
    const optionGroups =
      (args as unknown as { optionGroups: { options: { value: string; label: string }[] }[] })
        .optionGroups ?? [];
    const allOptions = optionGroups.flatMap((g) => g.options);

    await step("Un clic sur le bouton ouvre le panel", async () => {
      const button = el?.querySelector(".fr-combobox__button") as HTMLButtonElement;

      await userEvent.click(button);

      await expect(button.getAttribute("aria-expanded")).toBe("true");
    });

    await step("Les checkboxes sont rendues", async () => {
      const checkboxes = el?.querySelectorAll(".fr-checkbox-group input");

      await expect(checkboxes?.length).toBe(allOptions.length);
    });

    await step("Cocher une checkbox met à jour son état", async () => {
      const firstCheckbox = el?.querySelector(".fr-checkbox-group input") as HTMLInputElement;

      await userEvent.click(firstCheckbox);

      await expect(firstCheckbox.checked).toBe(true);
    });
  }}
/>

<Story
  name="Options groupées"
  args={{
    id: "combobox-grouped",
    optionGroups: groupedOptions,
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");

    await step("Un clic sur le bouton ouvre le panel", async () => {
      const button = el?.querySelector(".fr-combobox__button") as HTMLButtonElement;

      await userEvent.click(button);
    });

    await step("Les légendes des groupes sont affichées", async () => {
      const legends = el?.querySelectorAll("legend.fr-fieldset__legend");

      await expect(legends?.length).toBe(groupedOptions.length);

      for (let i = 0; i < groupedOptions.length; i++) {
        await expect(legends?.[i]?.textContent).toContain(groupedOptions[i].legend);
      }
    });

    await step("Le bon nombre de fieldsets est rendu", async () => {
      const fieldsets = el?.querySelectorAll("fieldset.fr-fieldset");

      await expect(fieldsets?.length).toBe(groupedOptions.length);
    });
  }}
/>

<Story
  name="Groupes avec descriptions"
  args={{
    id: "combobox-grouped-hints",
    optionGroups: groupedOptionsWithHints,
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");

    await step("Un clic sur le bouton ouvre le panel", async () => {
      const button = el?.querySelector(".fr-combobox__button") as HTMLButtonElement;

      await userEvent.click(button);
    });

    await step("Les légendes et textes d’aide des groupes sont affichés", async () => {
      const legends = el?.querySelectorAll("legend.fr-fieldset__legend");

      await expect(legends?.length).toBe(groupedOptionsWithHints.length);

      for (let i = 0; i < groupedOptionsWithHints.length; i++) {
        await expect(legends?.[i]?.textContent).toContain(groupedOptionsWithHints[i].legend);

        const hint = legends?.[i]?.querySelector(".fr-hint-text");

        await expect(hint?.textContent?.trim()).toBe(groupedOptionsWithHints[i].hint);
      }
    });
  }}
/>

<Story
  name="Sélection multiple avec groupes"
  args={{
    id: "combobox-multi-grouped",
    multiple: true,
    selectAllButton: true,
    optionGroups: groupedOptionsWithHints,
  }}
/>

<Story
  name="Sans recherche"
  args={{
    id: "combobox-no-search",
    searchable: false,
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");

    await step("Un clic sur le bouton ouvre le panel", async () => {
      const button = el?.querySelector(".fr-combobox__button") as HTMLButtonElement;

      await userEvent.click(button);
    });

    await step("Le champ de recherche n’est pas affiché", async () => {
      const search = el?.querySelector(".fr-combobox__search");

      await expect(search).toBeFalsy();
    });
  }}
/>

<Story
  name="Désactivé"
  args={{
    id: "combobox-disabled",
    disabled: true,
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");

    await step("Le bouton est désactivé", async () => {
      const button = el?.querySelector(".fr-combobox__button") as HTMLButtonElement;

      await expect(button?.disabled).toBe(true);
    });
  }}
/>

<Story
  name="Erreur"
  args={{
    id: "combobox-error",
    status: "error",
    errorMessage: "Texte d’erreur obligatoire",
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");

    await step("Le select-group a la classe de statut correspondante", async () => {
      await expect(el?.classList.contains("fr-select-group--error")).toBe(true);
    });

    await step("Le message d’erreur est affiché", async () => {
      const message = el?.querySelector(".fr-message--error");

      await expect(message).toBeTruthy();
      await expect(message?.textContent?.trim()).toBe(
        (args as unknown as { errorMessage: string }).errorMessage,
      );
    });
  }}
/>

<Story
  name="Succès"
  args={{
    id: "combobox-success",
    status: "valid",
    validMessage: "Texte de validation optionnel",
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");

    await step("Le select-group a la classe de statut correspondante", async () => {
      await expect(el?.classList.contains("fr-select-group--valid")).toBe(true);
    });

    await step("Le message de succès est affiché", async () => {
      const message = el?.querySelector(".fr-message--valid");

      await expect(message).toBeTruthy();
      await expect(message?.textContent?.trim()).toBe(
        (args as unknown as { validMessage: string }).validMessage,
      );
    });
  }}
/>

<Story
  name="Grand volume d'options"
  args={{
    id: "combobox-villes",
    label: "Ville de résidence",
    placeholder: "Rechercher une ville",
    multiple: true,
    searchable: true,
    selectAllButton: true,
    optionGroups: villesOptionGroups,
    values: [],
  }}
/>

<Story
  name="Tout sélectionner avec filtre"
  args={{
    id: "combobox-select-all-filter",
    multiple: true,
    searchable: true,
    selectAllButton: true,
    optionGroups: selectAllTestGroups,
    values: [],
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-select-group");

    await step("Ouvrir le panel", async () => {
      const button = el?.querySelector(".fr-combobox__button") as HTMLButtonElement;

      await userEvent.click(button);

      await waitFor(() => {
        const checkboxes = el?.querySelectorAll(".fr-checkbox-group input");
        expect(checkboxes?.length).toBeGreaterThanOrEqual(6);
      });
    });

    const findSelectAllBtn = () =>
      Array.from(el?.querySelectorAll("button") ?? []).find((btn) =>
        btn.textContent?.trim().match(/^Tout (dé)?sélectionner$/),
      ) as HTMLButtonElement;

    const getCheckedValues = () => {
      const checkboxes = el?.querySelectorAll<HTMLInputElement>(".fr-checkbox-group input:checked");
      return Array.from(checkboxes ?? []).map((cb) => cb.value);
    };

    await step(
      "Sans filtre, 'Tout sélectionner' sélectionne toutes les options non désactivées",
      async () => {
        await userEvent.click(findSelectAllBtn());

        await waitFor(() => {
          const checked = getCheckedValues();

          expect(checked).toContain("nord-1");
          expect(checked).toContain("nord-2");
          expect(checked).not.toContain("nord-3");
          expect(checked).toContain("sud-1");
          expect(checked).toContain("sud-2");
          expect(checked).toContain("sud-3");
          expect(checked.length).toBe(5);
        });
      },
    );

    await step("'Tout désélectionner' vide la sélection", async () => {
      await userEvent.click(findSelectAllBtn());

      await waitFor(() => {
        const checked = getCheckedValues();
        expect(checked.length).toBe(0);
      });
    });

    const setSearchQuery = async (query: string) => {
      const searchInput = el?.querySelector("input.fr-input") as HTMLInputElement;

      searchInput.value = query;
      searchInput.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => requestAnimationFrame(r));
    };

    await step(
      "Filtrer par légende puis 'Tout sélectionner' ne sélectionne que le groupe filtré",
      async () => {
        await setSearchQuery("Nord");

        await userEvent.click(findSelectAllBtn());

        await waitFor(() => {
          const checked = getCheckedValues();

          expect(checked).toContain("nord-1");
          expect(checked).toContain("nord-2");
          expect(checked).not.toContain("nord-3");
          expect(checked).not.toContain("sud-1");
          expect(checked.length).toBe(2);
        });
      },
    );

    await step(
      "Filtrer par légende 'Sud' puis 'Tout sélectionner' préserve les sélections existantes",
      async () => {
        await setSearchQuery("Sud");

        await userEvent.click(findSelectAllBtn());

        await waitFor(() => {
          const checked = getCheckedValues();
          expect(checked).toContain("sud-1");
          expect(checked).toContain("sud-2");
          expect(checked).toContain("sud-3");
        });

        await setSearchQuery("");

        await waitFor(() => {
          const checked = getCheckedValues();
          expect(checked).toContain("nord-1");
          expect(checked).toContain("nord-2");
          expect(checked).toContain("sud-1");
          expect(checked).toContain("sud-2");
          expect(checked).toContain("sud-3");
          expect(checked.length).toBe(5);
        });
      },
    );

    await step("'Tout désélectionner' avec filtre ne retire que les options visibles", async () => {
      await setSearchQuery("Sud");

      await waitFor(() => {
        const checked = getCheckedValues();
        expect(checked).toContain("sud-1");
      });

      await userEvent.click(findSelectAllBtn());

      await waitFor(() => {
        const checked = getCheckedValues();
        expect(checked).not.toContain("sud-1");
        expect(checked).not.toContain("sud-2");
        expect(checked).not.toContain("sud-3");
      });

      await setSearchQuery("");

      await waitFor(() => {
        const checked = getCheckedValues();
        expect(checked).toContain("nord-1");
        expect(checked).toContain("nord-2");
        expect(checked).not.toContain("sud-1");
        expect(checked).not.toContain("sud-2");
        expect(checked).not.toContain("sud-3");
        expect(checked.length).toBe(2);
      });
    });

    await step("Recherche sans résultat désactive le bouton 'Tout sélectionner'", async () => {
      await setSearchQuery("zzzzz");

      const selectAllBtn = findSelectAllBtn();

      await expect(selectAllBtn?.disabled).toBe(true);
    });
  }}
/>
