<svelte:options
  customElement={{ extend: avecEnregistrementIdempotent("lab-anssi-mes-services-cyber-bandeau") }}
/>

<script lang="ts">
  import Bandeau from "$lib/composants/mes-services-cyber/bandeau/Bandeau.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<Bandeau {...props}>
  <slot />
</Bandeau>
