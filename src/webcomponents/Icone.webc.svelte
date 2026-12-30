<svelte:options
  customElement={{
    props: {
      nom: { reflect: false, type: "String", attribute: "nom" },
      taille: { reflect: false, type: "String", attribute: "taille" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-icone", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import Icone from "$lib/composants/Icone.svelte";
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<Icone {...props}>
  <slot />
</Icone>
