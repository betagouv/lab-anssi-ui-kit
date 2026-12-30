<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      title: { attribute: "title", type: "String" },
      fullscreen: { attribute: "fullscreen", type: "String" },
      fullscreenAriaLabel: { attribute: "fullscreen-aria-label", type: "String" },
      isExpanded: { attribute: "is-expanded", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-transcription"),
  }}
/>

<script lang="ts">
  import DsfrTranscription from "$lib/dsfr/DsfrTranscription.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrTranscription {...props}>
  <slot />
</DsfrTranscription>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
