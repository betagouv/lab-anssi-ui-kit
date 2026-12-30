<svelte:options
  customElement={{
    props: {
      fluid: { attribute: "fluid", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-container"),
  }}
/>

<script lang="ts">
  import DsfrContainer from "$lib/dsfr/DsfrContainer.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrContainer {...props}>
  <slot />
</DsfrContainer>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host($tag: "dsfr-container");
</style>
