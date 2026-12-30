<svelte:options
  customElement={{
    props: {
      ancres: { attribute: "ancres", type: "Array" },
      indexActif: { attribute: "index-actif", type: "Number" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-ancres"),
  }}
/>

<script lang="ts">
  import AncresParcours from "$lib/composants/AncresParcours.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<AncresParcours {...props}>
  <slot />
</AncresParcours>
