<svelte:options
  customElement={{
    props: {
      tags: { attribute: "tags", type: "Array" },
      type: { attribute: "type", type: "String" },
      size: { attribute: "size", type: "String" },
      groupMarkup: { attribute: "group-markup", type: "String" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-tags-group", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrTagsGroup from "$lib/dsfr/DsfrTagsGroup.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<DsfrTagsGroup
  {...props}
  onselected={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("selected", { detail, bubbles: true }))}
  onunselected={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("unselected", { detail, bubbles: true }))}
>
  <slot />
</DsfrTagsGroup>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
</style>
