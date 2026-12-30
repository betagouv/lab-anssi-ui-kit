<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      hideLabel: { attribute: "hide-label", type: "Boolean" },
      name: { attribute: "name", type: "String" },
      hint: { attribute: "hint", type: "String" },
      size: { attribute: "size", type: "String" },
      min: { attribute: "min", type: "Number" },
      max: { attribute: "max", type: "Number" },
      value: { attribute: "value", type: "Number", reflect: true },
      step: { attribute: "step", type: "Number" },
      prefix: { attribute: "prefix", type: "String" },
      suffix: { attribute: "suffix", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean" },
      isDouble: { attribute: "is-double", type: "Boolean" },
      value2: { attribute: "value2", type: "Number", reflect: true },
      minValueLabel: { attribute: "min-value-label", type: "String" },
      maxValueLabel: { attribute: "max-value-label", type: "String" },
      isStep: { attribute: "is-step", type: "Boolean" },
      indicators: { attribute: "indicators", type: "Boolean" },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      hideOutputLabel: { attribute: "hide-output-label", type: "Boolean" },
      labelSize: { attribute: "label-size", type: "String" },
      labelWeight: { attribute: "label-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-range"),
  }}
/>

<script lang="ts">
  import DsfrRange from "$lib/dsfr/DsfrRange.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrRange
  {...props}
  onvaluechanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valuechanged", { detail, bubbles: true }))}
  onvalue2changed={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("value2changed", { detail, bubbles: true }))}
>
  <slot name="messagesgroup" slot="messagesgroup" />
</DsfrRange>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
</style>
