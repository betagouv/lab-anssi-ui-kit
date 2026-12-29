<svelte:options
  customElement={{
    props: {
      label: { attribute: "label", type: "String" },
      accent: { attribute: "accent", type: "String" },
      ellipsis: { attribute: "ellipsis", type: "Boolean" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      hasNoIcon: { attribute: "has-no-icon", type: "Boolean" },
      icon: { attribute: "icon", type: "String" },
      size: { attribute: "size", type: "String" },
      status: { attribute: "status", type: "String" },
      type: { attribute: "type", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-badge", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrBadge from "$lib/dsfr/DsfrBadge.svelte";
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrBadge {...props}>
  <slot />
</DsfrBadge>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host("inline-flex");
</style>
