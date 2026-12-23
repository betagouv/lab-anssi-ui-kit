<script lang="ts">
  import DsfrTag from "$lib/dsfr/DsfrTag.svelte";

  let pressed = $state(false);
</script>

<DsfrTag type="pressable" label="Filtre" bind:pressed />
<button onclick={() => (pressed = false)}>Réinitialiser</button>
<p>{pressed ? "Sélectionné" : "Non sélectionné"}</p>
