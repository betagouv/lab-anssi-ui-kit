<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      href: { attribute: "href", type: "String" },
      variant: { attribute: "variant", type: "String" },
      markup: { attribute: "markup", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-connect"),
  }}
/>

<script lang="ts">
  import DsfrConnect from "$lib/dsfr/DsfrConnect.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrConnect {...props}>
  <slot />
</DsfrConnect>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
