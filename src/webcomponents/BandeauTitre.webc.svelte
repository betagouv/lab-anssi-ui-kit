<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      description: { reflect: false, type: "String", attribute: "description" },
      filAriane: { reflect: false, type: "Array", attribute: "fil-ariane" },
      tag: { reflect: false, type: "Object", attribute: "tag" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-bandeau-titre"),
  }}
/>

<script lang="ts">
  import BandeauTitre from "$lib/composants/blog/BandeauTitre.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<BandeauTitre {...props}>
  <slot name="filariane" slot="filariane" />
</BandeauTitre>

<style>
  :global(::slotted([slot="titre"])) {
    font-size: 2rem;
    font-weight: 700;
    line-height: 2.5rem;
    margin: 0;
  }

  :global(::slotted([slot="description"])) {
    font-size: 1.125rem;
    font-weight: 400;
    line-height: 1.75rem;
    margin: 0;
  }
</style>
