<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      variante: { reflect: false, type: "String", attribute: "variante" },
      taille: { reflect: false, type: "String", attribute: "taille" },
      icone: { reflect: false, type: "String", attribute: "icone" },
      positionIcone: { reflect: false, type: "String", attribute: "position-icone" },
      actif: { reflect: false, type: "Boolean", attribute: "actif" },
      largeurMaximale: { reflect: false, type: "Boolean", attribute: "largeur-maximale" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-bouton", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import Bouton from "$lib/composants/Bouton.svelte";
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<Bouton {...props}>
  <slot />
</Bouton>
