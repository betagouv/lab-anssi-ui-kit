<script lang="ts">
  import CarrouselTuiles from "$lib/composants/carrousel-tuiles/CarrouselTuiles.svelte";
  import "../../src/webcomponents/CarrouselTuiles.webc.svelte";

  const tuiles = ["Première tuile", "Deuxième tuile", "Troisième tuile"];
</script>

<div id="carrousel-svelte">
  <CarrouselTuiles regionLabel="Carrousel Svelte">
    {#each tuiles as tuile (tuile)}
      <article>{tuile}</article>
    {/each}
  </CarrouselTuiles>
</div>

<lab-anssi-carrousel-tuiles region-label="Carrousel Web Component">
  {#each tuiles as tuile (tuile)}
    <article>{tuile}</article>
  {/each}
</lab-anssi-carrousel-tuiles>
