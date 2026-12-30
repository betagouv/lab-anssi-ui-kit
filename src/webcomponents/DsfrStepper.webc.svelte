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
  import DsfrStepper from "$lib/dsfr/DsfrStepper.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrStepper {...props}>
  <slot />
</DsfrStepper>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
