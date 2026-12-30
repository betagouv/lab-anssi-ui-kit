<svelte:options
  customElement={{
    props: {
      size: { attribute: "size", type: "String" },
      caption: { attribute: "caption", type: "String" },
      hasLink: { attribute: "has-link", type: "Boolean" },
      linkLabel: { attribute: "link-label", type: "String" },
      linkHref: { attribute: "link-href", type: "String" },
      type: { attribute: "type", type: "String" },
      imgRatio: { attribute: "img-ratio", type: "String" },
      vidRatio: { attribute: "vid-ratio", type: "String" },
      img: { attribute: "img", type: "Object" },
      vid: { attribute: "vid", type: "Object" },
      svg: { attribute: "svg", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-content"),
  }}
/>

<script lang="ts">
  import DsfrContent from "$lib/dsfr/DsfrContent.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrContent {...props}>
  <slot name="image" slot="image" />
  <slot name="svg" slot="svg" />
  <slot name="video" slot="video" />
  <slot name="caption" slot="caption" />
</DsfrContent>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";

  @include set-shadow-host();

  :global(::slotted([slot="image"])) {
    @include size(100%, auto);
  }
</style>
