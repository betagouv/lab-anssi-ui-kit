<svelte:options
  customElement={{
    props: {
      title: { attribute: "title", type: "String" },
      buttons: { attribute: "buttons", type: "Object" },
      disabled: { attribute: "disabled", type: "Boolean" },
      text: { attribute: "text", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-share", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrShare from "$lib/dsfr/DsfrShare.svelte";
  import {
    avecEnregistrementIdempotent,
    withIconsStyleSheet,
    setThemeable,
  } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrShare {...props}>
  <slot />
</DsfrShare>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
