<svelte:options
  customElement={{
    extend: avecEnregistrementIdempotent("lab-anssi-centre-aide", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import CentreAide from "$lib/composants/CentreAide.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);

  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<CentreAide
  {...props}
  hostElement={host}
  onlienclique={(detail) =>
    host.dispatchEvent(new CustomEvent("lienclique", { detail, bubbles: true }))}
>
  <slot />
</CentreAide>
