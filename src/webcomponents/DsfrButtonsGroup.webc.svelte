<svelte:options
  customElement={{
    props: {
      size: { attribute: "size", type: "String" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      iconPlace: { attribute: "icon-place", type: "String" },
      groupMarkup: { attribute: "group-markup", type: "String" },
      inline: { attribute: "inline", type: "String" },
      equisized: { attribute: "equisized", type: "Boolean" },
      align: { attribute: "align", type: "String" },
      reverse: { attribute: "reverse", type: "Boolean" },
      buttons: { attribute: "buttons", type: "Object" },
    },
    extend: avecEnregistrementIdempotent("dsfr-buttons-group", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrButtonsGroup from "$lib/dsfr/DsfrButtonsGroup.svelte";
  import {
    avecEnregistrementIdempotent,
    withIconsStyleSheet,
    setThemeable,
  } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrButtonsGroup {...props}>
  <slot />
</DsfrButtonsGroup>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
