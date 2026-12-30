<svelte:options
  customElement={{
    props: {
      titre: { attribute: "titre", type: "String" },
      labelBouton: { attribute: "label-bouton", type: "String" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-presentation-anssi"),
  }}
/>

<script lang="ts">
  import PresentationANSSI from "$lib/composants/vitrines-produits/briques/PresentationANSSI.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<PresentationANSSI {...props}>
  <slot />
  <slot name="lien" slot="lien" />
</PresentationANSSI>

<style>
  :global(::slotted([slot="titre"])) {
    color: var(--presentation-anssi-couleur-titre, var(--text-title-grey));
    margin: 0 auto 1rem;
    font-size: 2rem;
    font-weight: 700;
    line-height: 2.5rem;
  }
</style>
