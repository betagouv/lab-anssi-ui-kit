<svelte:options
  customElement={{
    props: {
      tuiles: { attribute: "tuiles", type: "Array" },
      fond: { attribute: "fond", type: "String" },
      regionLabel: { attribute: "region-label", type: "String" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-carrousel-tuiles", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import CarrouselTuiles from "$lib/composants/carrousel-tuiles/CarrouselTuiles.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<CarrouselTuiles {...props}>
  <slot />
</CarrouselTuiles>

<style lang="scss">
  @import "@gouvfr/dsfr/src/dsfr/core/style/selector/setting/breakpoint";
  @import "@gouvfr/dsfr/src/dsfr/core/style/selector/tool/breakpoint";

  :host(lab-anssi-carrousel-tuiles) {
    display: block;
    box-sizing: border-box;
  }

  :global(::slotted(*)) {
    @include respond-to("sm") {
      min-width: calc(100% - (16px * 2));
      scroll-snap-align: center;
    }

    @include respond-from("md") {
      flex: 1;
    }
  }
</style>
