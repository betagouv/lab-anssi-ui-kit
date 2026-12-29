<svelte:options
  customElement={{
    props: {
      title: { attribute: "title", type: "String" },
      items: { attribute: "items", type: "Object" },
      buttonLabel: { attribute: "button-label", type: "String" },
      buttonId: { attribute: "button-id", type: "String" },
      titleId: { attribute: "title-id", type: "String" },
      hasTitle: { attribute: "has-title", type: "Boolean" },
      modifier: { attribute: "modifier", type: "String" },
      activeItem: { attribute: "active-item", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-side-menu"),
  }}
/>

<script lang="ts">
  import DsfrSideMenu from "$lib/dsfr/DsfrSideMenu.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrSideMenu {...props}>
  <slot />
</DsfrSideMenu>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
