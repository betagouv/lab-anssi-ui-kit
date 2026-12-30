<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      soustitre: { reflect: false, type: "String", attribute: "soustitre" },
      illustration: { reflect: false, type: "Object", attribute: "illustration" },
      badge: { reflect: false, type: "Boolean", attribute: "badge" },
      actiongauche: { reflect: false, type: "Object", attribute: "actiongauche" },
      actiondroite: { reflect: false, type: "Object", attribute: "actiondroite" },
      partenaires: { reflect: false, type: "Array", attribute: "partenaires" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-brique-hero"),
  }}
/>

<script lang="ts">
  import BriqueHero from "$lib/composants/vitrines-produits/briques/BriqueHero.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<BriqueHero {...props} />

<style>
  :global(::slotted([slot="titre"])) {
    font-size: 2rem;
    line-height: 2.5rem;
    font-weight: 700;
    margin: 0;
    color: white;
  }

  :global(::slotted([slot="soustitre"])) {
    font-size: 1.125rem;
    line-height: 1.75rem;
    font-weight: 400;
    margin: 0;
    color: white;
  }
</style>
