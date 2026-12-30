<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      segments: { attribute: "segments", type: "Array" },
      buttonAriaLabel: { attribute: "button-aria-label", type: "String" },
      buttonLabel: { attribute: "button-label", type: "String" },
      markup: { attribute: "markup", type: "String" },
      inverse: { attribute: "inverse", type: "Boolean" },
      hasMarginVariant: { attribute: "has-margin-variant", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-breadcrumb"),
  }}
/>

<script lang="ts">
  import DsfrBreadcrumb from "$lib/dsfr/DsfrBreadcrumb.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrBreadcrumb {...props}>
  <slot />
</DsfrBreadcrumb>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
