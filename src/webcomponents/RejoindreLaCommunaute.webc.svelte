<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      raisons: { reflect: false, type: "Array", attribute: "raisons" },
      action: { reflect: false, type: "Object", attribute: "action" },
      illustration: { reflect: false, type: "Object", attribute: "illustration" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-brique-rejoindre-la-communaute"),
  }}
/>

<script lang="ts">
  import RejoindreLaCommunaute from "$lib/composants/vitrines-produits/briques/RejoindreLaCommunaute.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<RejoindreLaCommunaute {...props}>
  <slot />
</RejoindreLaCommunaute>

<style>
  :global(::slotted([slot="titre"])) {
    font-size: 1.75rem;
    line-height: 2.25rem;
    font-weight: 700;
    word-break: break-word;
    margin: 0;
  }
</style>
