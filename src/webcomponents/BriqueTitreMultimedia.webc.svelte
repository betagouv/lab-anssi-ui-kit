<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      multimedia: { reflect: false, type: "Object", attribute: "multimedia" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-titre-multimedia"),
  }}
/>

<script lang="ts">
  import BriqueTitreMultimedia from "$lib/composants/vitrines-produits/briques/BriqueTitreMultimedia.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<BriqueTitreMultimedia {...props} />

<style>
  :global(::slotted([slot="titre"])) {
    font-size: 28px;
    line-height: 36px;
    margin: 0;
    text-align: center;
    font-weight: bold;
  }
</style>
