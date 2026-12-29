<svelte:options
  customElement={{
    props: {
      badges: { attribute: "badges", type: "Array" },
      size: { attribute: "size", type: "String" },
      groupMarkup: { attribute: "group-markup", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-badges-group", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrBadgesGroup from "$lib/dsfr/DsfrBadgesGroup.svelte";
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrBadgesGroup {...props}>
  <slot />
</DsfrBadgesGroup>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
