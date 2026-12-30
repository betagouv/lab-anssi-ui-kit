<script lang="ts">
  export interface DsfrContainerProps {
    /** Permet de définir le conteneur comme "fluide" ou non */
    fluid?: boolean;
  }

  let { fluid = false }: DsfrContainerProps = $props();
</script>

<div class={[!fluid && "fr-container", fluid && "fr-container--fluid"]}>
  <slot></slot>
</div>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/grid/module/container";
  @include grid($grid-settings);
  @include set-dsfr-sizing("container");
  @include set-dsfr-sizing("container-fluid");
</style>
