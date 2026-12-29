<svelte:options
  customElement={{
    props: {
      title: { attribute: "title", type: "String" },
      size: { attribute: "size", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-logo"),
  }}
/>

<script lang="ts">
  import DsfrLogo from "$lib/dsfr/DsfrLogo.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrLogo {...props}>
  <slot />
</DsfrLogo>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host("inline-block");
</style>
