<svelte:options
  customElement={{
    props: {
      index: { attribute: "index", type: "Number" },
      etapeMarelle: { attribute: "etape-marelle", type: "Object" },
      baliseTitre: { attribute: "balise-titre", type: "String" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-marelle-etape"),
  }}
/>

<script lang="ts">
  import Etape from "$lib/composants/marelle/Etape.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<Etape {...props}>
  <slot />
</Etape>
