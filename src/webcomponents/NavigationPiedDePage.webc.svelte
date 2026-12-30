<svelte:options
  customElement={{
    props: {
      conforme: { type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-navigation-pied-de-page"),
  }}
/>

<script lang="ts">
  import NavigationPiedDePage from "$lib/composants/pied-de-page/NavigationPiedDePage.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<NavigationPiedDePage {...props}>
  <slot />
</NavigationPiedDePage>
