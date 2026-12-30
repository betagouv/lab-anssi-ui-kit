<svelte:options
  customElement={{
    props: {
      titre: { attribute: "titre", type: "String" },
      baliseTitre: { attribute: "balise-titre", type: "String" },
      description: { attribute: "description", type: "String" },
      mention: { attribute: "mention", type: "String" },
      urlImage: { attribute: "url-image", type: "String" },
      sansBoutons: { attribute: "sans-boutons", type: "Boolean" },
      sansImage: { attribute: "sans-image", type: "Boolean" },
      sansMention: { attribute: "sans-mention", type: "Boolean" },
      avecFilAriane: { attribute: "avec-fil-ariane", type: "Boolean" },
      liensFilAriane: { attribute: "liens-fil-ariane", type: "Array" },
      type: { attribute: "type", type: "String" },
      theme: { attribute: "theme", type: "String" },
      inverse: { attribute: "inverse", type: "Boolean" },
      simple: { attribute: "simple", type: "Boolean" },
      ficheCatalogue: { attribute: "fiche-catalogue", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-bandeau-page"),
  }}
/>

<script lang="ts">
  import BandeauPage from "$lib/composants/BandeauPage.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<BandeauPage {...props}>
  <slot name="badgesgroup" slot="badgesgroup" />
  <slot name="buttonsgroup" slot="buttonsgroup" />
  <slot name="media" slot="media" />
</BandeauPage>

<style>
  :host {
    display: block;
    background-color: transparent;
    box-sizing: border-box;
  }

  :global(::slotted([slot="titre"])) {
    color: var(--text-color-titre, var(--text-inverted-grey));
    font-weight: 700;
    font-size: 2.5rem;
    line-height: 3rem;
    margin-block: 0 0.75rem;
  }

  :global(::slotted([slot="description"])) {
    color: var(--text-color-description, var(--text-inverted-grey));
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-block: var(--description-margin-block, 0);
  }

  :global(::slotted([slot="mention"])) {
    color: var(--text-color-description, var(--text-inverted-grey));
    font-size: 0.875rem;
    line-height: 1.5rem;
    margin-block: 0;
  }
</style>
