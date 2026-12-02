<svelte:options
  customElement={{
    props: {
      title: { attribute: "title", type: "String" },
      nextStep: { attribute: "next-step", type: "String" },
      currentStep: { attribute: "current-step", type: "Number" },
      stepCount: { attribute: "step-count", type: "Number" },
      level: { attribute: "level", type: "Number" },
      hideDetails: { attribute: "hide-details", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-stepper"),
  }}
/>

<script lang="ts">
  import { headingLevels, type HeadingLevel, type HeadingMarkup } from "$lib/types";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  export interface DsfrStepperProps {
    /** Titre de l'indicateur d'étapes */
    title: string;
    /** Titre de la prochaine étape */
    nextStep: string;
    /** Numéro de l'étape courrante */
    currentStep: number;
    /** Nombre d'étapes */
    stepCount: number;
    /** Niveau du titre (défaut: 2) */
    level?: HeadingLevel;
    /** Si true, masque les textes de détail en lien avec l'étape suivante  */
    hideDetails?: boolean;
  }

  let {
    title,
    nextStep,
    currentStep,
    stepCount,
    level = 2,
    hideDetails = false,
  }: DsfrStepperProps = $props();
  let markup: HeadingMarkup = $derived.by(
    () => (headingLevels.includes(level) ? `h${level}` : `h2`) as HeadingMarkup,
  );
</script>

<div class="fr-stepper">
  <svelte:element this={markup} class="fr-stepper__title">
    {title}
    <span class="fr-stepper__state">Étape {currentStep} sur {stepCount}</span>
  </svelte:element>
  <div class="fr-stepper__steps" data-fr-current-step={currentStep} data-fr-steps={stepCount}></div>
  {#if !hideDetails}
    <p class="fr-stepper__details">
      <span class="fr-text--bold">Étape suivante :</span>
      {nextStep}
    </p>
  {/if}
</div>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/heading";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/font-weight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/stepper/stepper.main.css";

  @include set-shadow-host();
  @include set-dsfr-sizing("stepper");
</style>
