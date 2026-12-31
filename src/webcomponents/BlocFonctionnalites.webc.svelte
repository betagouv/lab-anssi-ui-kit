<svelte:options
  customElement={{
    props: {
      titre: { attribute: "titre", type: "String" },
      description: { attribute: "description", type: "String" },
      baliseTitre: { attribute: "balise-titre", type: "String" },
      avecControleSegmente: { attribute: "avec-controle-segmente", type: "Boolean" },
      elementsDuControleSegmente: { attribute: "elements-du-controle-segmente", type: "Array" },
      tailleControleSegmente: { attribute: "taille-controle-segmente", type: "String" },
      fonctionnalites: { attribute: "fonctionnalites", type: "Array" },
      baliseDesSousTitres: { attribute: "balise-des-sous-titres", type: "String" },
      cliquable: { attribute: "cliquable", type: "Boolean" },
      avecCTA: { attribute: "avec-cta", type: "Boolean" },
      orientationMedia: { attribute: "orientation-media", type: "String" },
      imagePlaceholder: { attribute: "image-placeholder", type: "String" },
      activeDefilement: { attribute: "active-defilement", type: "Boolean" },
      delaiDefilement: { attribute: "delai-defilement", type: "Number" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-fonctionnalites", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import BlocFonctionnalites from "$lib/composants/BlocFonctionnalites.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);
  const { ...props } = $props();
</script>

<BlocFonctionnalites {...props} hostElement={host} />

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  :host(lab-anssi-fonctionnalites) {
    display: block;
    box-sizing: border-box;
  }

  :global(::slotted([slot="titre"])) {
    color: var(--text-title-grey);
    font-size: 2.5rem;
    font-weight: bold;
    line-height: 3rem;
    margin-block: 0;
  }

  :global(::slotted([slot="description"])) {
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-block: 0;
  }
</style>
