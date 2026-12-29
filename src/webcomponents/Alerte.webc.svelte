<svelte:options
  customElement={{
    props: {
      description: { reflect: false, type: "String", attribute: "description" },
      type: { reflect: false, type: "String", attribute: "type" },
      fermable: { reflect: false, type: "Boolean", attribute: "fermable" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-alerte"),
  }}
/>

<script lang="ts">
  import Alerte from "$lib/composants/Alerte.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<Alerte {...props}>
  <slot />
</Alerte>
