<svelte:options
  customElement={{
    props: {
      label: { attribute: "label", type: "String" },
      type: { attribute: "type", type: "String" },
      size: { attribute: "size", type: "String" },
      href: { attribute: "href", type: "String" },
      blank: { attribute: "blank", type: "Boolean" },
      title: { attribute: "title", type: "String" },
      pressed: { attribute: "pressed", type: "Boolean" },
      disabled: { attribute: "disabled", type: "Boolean" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      icon: { attribute: "icon", type: "String" },
      accent: { attribute: "accent", type: "String" },
      id: { attribute: "id", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-tag", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrTag from "$lib/dsfr/DsfrTag.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<DsfrTag
  {...props}
  onselected={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("selected", { detail, bubbles: true }))}
  onunselected={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("unselected", { detail, bubbles: true }))}
>
  <slot />
</DsfrTag>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host("inline-flex");
</style>
