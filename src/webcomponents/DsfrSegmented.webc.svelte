<svelte:options
  customElement={{
    props: {
      size: { attribute: "size", type: "String" },
      legend: { attribute: "legend", type: "String" },
      legendInline: { attribute: "legend-inline", type: "Boolean" },
      noLegend: { attribute: "no-legend", type: "Boolean" },
      hint: { attribute: "hint", type: "String" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      elements: { attribute: "elements", type: "Array" },
      value: { attribute: "value", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-segmented", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrSegmented from "$lib/dsfr/DsfrSegmented.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);
  const { ...props } = $props();
</script>

<DsfrSegmented
  {...props}
  hostElement={host}
  onvaluechanged={(value) =>
    host?.dispatchEvent(new CustomEvent("valuechanged", { detail: value, bubbles: true }))}
/>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host("inline-flex");
  @include set-dsfr-sizing("segmented");
</style>
