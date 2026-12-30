<svelte:options
  customElement={{
    props: {
      for: { attribute: "for", type: "String" },
      label: { attribute: "label", type: "String" },
      hint: { attribute: "hint", type: "String" },
      hidden: { attribute: "hidden", type: "Boolean" },
      id: { attribute: "id", type: "String" },
      class: { attribute: "class", type: "String" },
      context: { attribute: "context", type: "String" },
      inline: { attribute: "inline", type: "Boolean" },
      status: { attribute: "status", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean" },
      labelSize: { attribute: "label-size", type: "String" },
      labelWeight: { attribute: "label-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-label"),
  }}
/>

<script lang="ts">
  import DsfrLabel from "$lib/dsfr/DsfrLabel.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrLabel {...props}>
  <slot />
</DsfrLabel>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
