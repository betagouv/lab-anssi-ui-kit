<svelte:options
  customElement={{
    props: {
      elements: { attribute: "elements", type: "Array" },
      filtres: { attribute: "filtres", type: "Array" },
      horizontal: { attribute: "horizontal", type: "Boolean" },
      elementActif: { attribute: "element-actif", type: "String" },
      valeur: { attribute: "valeur", type: "String" },
      type: { attribute: "type", type: "String" },
      legende: { attribute: "legende", type: "String" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-filtres"),
  }}
/>

<script lang="ts">
  import FiltresCatalogue from "$lib/composants/FiltresCatalogue.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<FiltresCatalogue
  {...props}
  onvaleurachangee={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valeurachangee", { detail, bubbles: true }))}
/>
