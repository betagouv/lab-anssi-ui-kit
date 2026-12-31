<svelte:options
  customElement={{
    props: {
      sourceUtm: { attribute: "source-utm", type: "String" },
    },
    extend: avecEnregistrementIdempotent(
      "lab-anssi-bouton-suite-cyber-navigation",
      withIconsStyleSheet,
    ),
  }}
/>

<script lang="ts">
  import SuiteCyber from "$lib/composants/SuiteCyber.svelte";
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  const host = $host();

  const { ...props } = $props();
</script>

<SuiteCyber {...props} hostElement={host} />
