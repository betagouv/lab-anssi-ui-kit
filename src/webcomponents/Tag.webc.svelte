<svelte:options
  customElement={{
    props: {
      couleurFond: { reflect: false, type: "String", attribute: "couleur-fond" },
      couleurTexte: { reflect: false, type: "String", attribute: "couleur-texte" },
      label: { reflect: false, type: "String", attribute: "label" },
      taille: { reflect: false, type: "String", attribute: "taille" },
      type: { reflect: false, type: "String", attribute: "type" },
      presse: { reflect: false, type: "Boolean", attribute: "presse" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-tag"),
  }}
/>

<script lang="ts">
  import Tag from "$lib/composants/Tag.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<Tag {...props}>
  <slot />
</Tag>
