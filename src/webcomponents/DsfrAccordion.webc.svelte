<svelte:options
  customElement={{
    props: {
      isExpanded: { attribute: "is-expanded", type: "Boolean" },
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      content: { attribute: "content", type: "String" },
      titleMarkupLevel: { attribute: "title-markup-level", type: "Number" },
    },
    extend: avecEnregistrementIdempotent("dsfr-accordion"),
  }}
/>

<script lang="ts">
  import DsfrAccordion from "$lib/dsfr/DsfrAccordion.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrAccordion {...props}>
  <slot />
</DsfrAccordion>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
