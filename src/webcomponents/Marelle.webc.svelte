<svelte:options
  customElement={{
    props: {
      titre: { attribute: "titre", type: "String" },
      baliseTitre: { attribute: "balise-titre", type: "String" },
      etapesmarelle: { attribute: "etapesmarelle", type: "Array" },
      baliseSousTitre: { attribute: "balise-sous-titre", type: "String" },
      action: { attribute: "action", type: "Object" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-marelle"),
  }}
/>

<script lang="ts">
  import Marelle from "$lib/composants/marelle/Marelle.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<Marelle {...props}>
  <slot />
  <slot name="marelle-titre" slot="marelle-titre" />
  <slot name="marelle-action" slot="marelle-action" />
</Marelle>

<style>
  :host(lab-anssi-marelle) {
    display: block;
    box-sizing: border-box;
  }

  :global(::slotted([slot="marelle-titre"])) {
    color: var(--brique-marelle-titre-couleur, var(--text-title-grey, #161616));
    font-size: 32px;
    font-weight: 700;
    line-height: 40px;
    margin-block: 0;
    text-align: center;
  }
</style>
