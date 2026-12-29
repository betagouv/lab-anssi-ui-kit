<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      temoignages: { reflect: false, type: "Array", attribute: "temoignages" },
      size: { reflect: false, type: "String", attribute: "size" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-temoignages"),
  }}
/>

<script lang="ts">
  import Temoignages from "$lib/composants/vitrines-produits/briques/temoignages/Temoignages.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<Temoignages {...props}>
  <slot />
</Temoignages>
