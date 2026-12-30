<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      href: { reflect: false, type: "String", attribute: "href" },
      variante: { reflect: false, type: "String", attribute: "variante" },
      taille: { reflect: false, type: "String", attribute: "taille" },
      icone: { reflect: false, type: "String", attribute: "icone" },
      apparence: { reflect: false, type: "String", attribute: "apparence" },
      cible: { reflect: false, type: "String", attribute: "cible" },
      positionIcone: { reflect: false, type: "String", attribute: "position-icone" },
      actif: { reflect: false, type: "Boolean", attribute: "actif" },
      largeurMaximale: { reflect: false, type: "Boolean", attribute: "largeur-maximale" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-lien", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import Lien from "$lib/composants/Lien.svelte";
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<Lien {...props}>
  <slot />
</Lien>
