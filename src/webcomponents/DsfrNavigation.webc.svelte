<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      ariaLabel: { attribute: "aria-label", type: "String" },
      items: { attribute: "items", type: "Array" },
    },
    extend: avecEnregistrementIdempotent("dsfr-navigation", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrNavigation from "$lib/dsfr/DsfrNavigation.svelte";
  import {
    avecEnregistrementIdempotent,
    withIconsStyleSheet,
    setThemeable,
  } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrNavigation {...props}>
  <slot />
</DsfrNavigation>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host("block", $tag: "dsfr-navigation");
</style>
