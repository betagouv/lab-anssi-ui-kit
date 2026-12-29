<svelte:options
  customElement={{
    props: {
      text: { attribute: "text", type: "String" },
      size: { attribute: "size", type: "String" },
      hasAuthor: { attribute: "has-author", type: "Boolean" },
      author: { attribute: "author", type: "String" },
      hasDetails: { attribute: "has-details", type: "Boolean" },
      sources: { attribute: "sources", type: "Array" },
      hasImage: { attribute: "has-image", type: "Boolean" },
      src: { attribute: "src", type: "String" },
      alt: { attribute: "alt", type: "String" },
      accent: { attribute: "accent", type: "String" },
      sourceUrl: { attribute: "source-url", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-quote"),
  }}
/>

<script lang="ts">
  import DsfrQuote from "$lib/dsfr/DsfrQuote.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrQuote {...props}>
  <slot />
</DsfrQuote>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
