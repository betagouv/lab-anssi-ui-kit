<svelte:options
  customElement={{
    props: {
      contenu: { reflect: false, type: "String", attribute: "contenu" },
      tableDesMatieres: { reflect: false, type: "Array", attribute: "table-des-matieres" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-page-crisp"),
  }}
/>

<script lang="ts">
  import PageCrisp from "$lib/composants/blog/PageCrisp.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<PageCrisp {...props}>
  <slot />
</PageCrisp>
