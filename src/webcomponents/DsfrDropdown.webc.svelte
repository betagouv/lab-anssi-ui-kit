<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      collapseId: { attribute: "collapse-id", type: "String" },
      buttonId: { attribute: "button-id", type: "String" },
      buttonTitle: { attribute: "button-title", type: "String" },
      buttonKind: { attribute: "button-kind", type: "String" },
      buttonSize: { attribute: "button-size", type: "String" },
      buttonIcon: { attribute: "button-icon", type: "String" },
      buttonIconPlace: { attribute: "button-icon-place", type: "String" },
      contentType: { attribute: "content-type", type: "String" },
      align: { attribute: "align", type: "String" },
      items: { attribute: "items", type: "Array" },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
    },
    extend: avecEnregistrementIdempotent("dsfr-dropdown", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrDropdown from "$lib/dsfr/DsfrDropdown.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);
  const { ...props } = $props();
</script>

<DsfrDropdown
  {...props}
  onitemclicked={(detail) =>
    host?.dispatchEvent(new CustomEvent("itemclicked", { detail, bubbles: true }))}
>
  <!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
  <slot />
</DsfrDropdown>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host("inline-flex");
  @include set-dsfr-sizing("dropdown");
</style>
