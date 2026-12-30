<svelte:options
  customElement={{
    props: {
      reactions: { attribute: "reactions", type: "Array" },
      variant: { attribute: "variant", type: "String" },
      tooltipTexte: { attribute: "tooltip-texte", type: "String" },
      tooltipId: { attribute: "tooltip-id", type: "String" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-reactions"),
  }}
/>

<script lang="ts">
  import Reactions from "$lib/composants/Reactions.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<Reactions
  {...props}
  onsupprimeReaction={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("supprimeReaction", { detail, bubbles: true }))}
  onajouteReaction={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("ajouteReaction", { detail, bubbles: true }))}
/>
