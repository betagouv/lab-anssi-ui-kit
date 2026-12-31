<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      content: { attribute: "content", type: "String" },
      type: { attribute: "type", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-tooltip"),
  }}
/>

<script lang="ts">
  import DsfrTooltip from "$lib/dsfr/DsfrTooltip.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrTooltip {...props} hostElement={host}>
  <slot />
</DsfrTooltip>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host("inline-flex");
  @include set-dsfr-sizing("tooltip");
</style>
