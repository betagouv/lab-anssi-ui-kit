<svelte:options
  customElement={{
    props: {
      text: { attribute: "text", type: "String" },
      id: { attribute: "id", type: "String" },
      size: { attribute: "size", type: "String" },
      accent: { attribute: "accent", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-highlight"),
  }}
/>

<script lang="ts">
  import DsfrHighlight from "$lib/dsfr/DsfrHighlight.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<DsfrHighlight {...props} />

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";

  @include set-shadow-host();

  :global(::slotted([slot="text"])) {
    @include text-style("md", true, true, null, true);
  }
</style>
