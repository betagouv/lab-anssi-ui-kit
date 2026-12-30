<svelte:options
  customElement={{
    extend: avecEnregistrementIdempotent("lab-anssi-resume-pssi"),
  }}
/>

<script lang="ts">
  import ResumePssi from "$lib/composants/ResumePssi.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<ResumePssi {...props}>
  <slot />
</ResumePssi>
