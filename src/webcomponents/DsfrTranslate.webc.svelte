<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      collapseId: { attribute: "collapse-id", type: "String" },
      noBorder: { attribute: "no-border", type: "Boolean" },
      languages: { attribute: "languages", type: "Array" },
      buttonId: { attribute: "button-id", type: "String" },
      buttonTitle: { attribute: "button-title", type: "String" },
      buttonKind: { attribute: "button-kind", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-translate"),
  }}
/>

<script lang="ts">
  import DsfrTranslate from "$lib/dsfr/DsfrTranslate.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrTranslate {...props}>
  <slot />
</DsfrTranslate>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host("block");
</style>
