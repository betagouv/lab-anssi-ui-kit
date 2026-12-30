<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      paragraphe: { reflect: false, type: "String", attribute: "paragraphe" },
      action: { reflect: false, type: "Object", attribute: "action" },
      ordre: { reflect: false, type: "String", attribute: "ordre" },
      illustration: { reflect: false, type: "Object", attribute: "illustration" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-brique-contenu-a-deux-colonnes"),
  }}
/>

<script lang="ts">
  import BriqueContenuADeuxColonnes from "$lib/composants/vitrines-produits/briques/BriqueContenuADeuxColonnes.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<BriqueContenuADeuxColonnes {...props} />

<style>
  :global(::slotted([slot="titre"])) {
    font-size: 1.75rem;
    line-height: 2.25rem;
    font-weight: 700;
    word-break: break-word;
    margin: 0;
  }

  :global(::slotted([slot="paragraphe"])) {
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
    margin: 0;
  }
</style>
