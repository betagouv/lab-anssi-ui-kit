<svelte:options
  customElement={{
    props: {
      versExterne: { type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-mes-services-cyber-lien-diagnostic-cyber"),
  }}
/>

<script lang="ts">
  import LienDiagnosticCyber from "$lib/composants/mes-services-cyber/lien/LienDiagnosticCyber.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<LienDiagnosticCyber {...props}>
  <slot />
</LienDiagnosticCyber>
