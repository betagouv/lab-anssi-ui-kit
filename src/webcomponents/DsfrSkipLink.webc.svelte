<svelte:options
  customElement={{
    props: {
      items: { attribute: "items", type: "Array" },
      ariaLabel: { attribute: "aria-label", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-skiplink"),
  }}
/>

<script lang="ts">
  import DsfrSkipLink from "$lib/dsfr/DsfrSkipLink.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrSkipLink {...props}>
  <slot />
</DsfrSkipLink>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
