<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import DsfrInput from "$lib/dsfr/DsfrInput.svelte";
  import DsfrTextarea from "$lib/dsfr/DsfrTextarea.svelte";
  import DsfrSelect from "$lib/dsfr/DsfrSelect.svelte";
  import DsfrCheckbox from "$lib/dsfr/DsfrCheckbox.svelte";
  import DsfrRadiosGroup from "$lib/dsfr/DsfrRadiosGroup.svelte";
  import DsfrCheckboxesGroup from "$lib/dsfr/DsfrCheckboxesGroup.svelte";

  const { Story } = defineMeta({
    title: "Exemples/DSFR",
    component: DsfrInput,
    args: {
      civilite: [
        { value: "madame", label: "Madame" },
        { value: "monsieur", label: "Monsieur" },
      ],
      competences: [
        { id: "skill-html", value: "html", label: "HTML" },
        { id: "skill-css", value: "css", label: "CSS" },
        { id: "skill-js", value: "javascript", label: "JavaScript" },
      ],
      statut: [
        {
          label: "Etudiant",
          id: "etudiant",
          name: "statut-1",
          value: "etudiant",
        },
        {
          label: "Freelance",
          id: "freelance",
          name: "statut-2",
          value: "freelance",
        },
        {
          label: "Salarié",
          id: "salarie",
          name: "statut-3",
          value: "salarie",
        },
      ],
    },
    tags: ["!autodocs", "!test"],
  });

  type Args = ComponentProps<DsfrInput>;
</script>

<Story name="Validation HTML des formulaires">
  {#snippet template(args: Args)}
    <div class="fr-container">
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@gouvfr/dsfr@1.14.1/dist/dsfr.min.css"
      />
      <h1>[POC] — Validation des champs de formulaires</h1>

      <form action="https://postman-echo.com/post" method="post">
        <fieldset class="fr-fieldset" aria-labelledby="text-legend text-messages">
          <legend class="fr-fieldset__legend" id="text-legend">
            Légende pour l'ensemble des éléments
            <span class="fr-hint-text">Texte de description additionnel</span>
          </legend>
          <!-- Civilité -->
          <div class="fr-fieldset__element">
            <DsfrSelect
              label="Civilité"
              id="webc-civilite"
              name="webc-civilite"
              placeholder="Sélectionnez une option"
              options={args.civilite}
              required
            />
          </div>
          <!-- Prénom -->
          <div class="fr-fieldset__element">
            <DsfrInput label="Prénom" id="webc-prenom" name="webc-prenom" required />
          </div>
          <!-- Nom -->
          <div class="fr-fieldset__element">
            <DsfrInput label="Nom" id="webc-nom" name="webc-nom" required />
          </div>
          <!-- Statut -->
          <div class="fr-fieldset__element">
            <DsfrRadiosGroup
              radios={args.statut}
              legend="Statut professionnel"
              size="md"
              id="webc-statut"
              name="webc-statut"
              required
            />
          </div>
          <!-- Compétences -->
          <div class="fr-fieldset__element">
            <DsfrCheckboxesGroup
              legend="Compétences"
              id="webc-competences"
              checkboxes={args.competences}
              inline
              required
            />
          </div>
          <!-- Ville -->
          <div class="fr-fieldset__element">
            <DsfrInput label="Ville" id="webc-ville" name="webc-ville" required />
          </div>
          <!-- Commentaire -->
          <div class="fr-fieldset__element">
            <div class="fr-input-group">
              <DsfrTextarea
                label="Libellé champ de saisie (Web Component)"
                name="webc-textarea"
                id="webc-textarea"
                rows={10}
                required
                minlength={10}
                maxlength={200}
                status="error"
                errorMessage="[Custom] Le commentaire doit comporter entre 10 et 200 caractères."
              />
            </div>
          </div>
          <!-- CGU -->
          <div class="fr-fieldset__element">
            <div class="fr-input-group">
              <DsfrCheckbox
                size="md"
                label="Accepter les conditions générales"
                id="webc-cgu"
                name="webc-cgu"
                required
              />
            </div>
          </div>

          <div class="fr-fieldset__element">
            <button class="fr-btn" type="submit" id="submit-btn">
              Enregistrer les informations
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  {/snippet}
</Story>
