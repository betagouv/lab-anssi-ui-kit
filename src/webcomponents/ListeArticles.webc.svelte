<svelte:options
  customElement={{
    props: {
      articles: { reflect: false, type: "Array", attribute: "articles" },
      categories: { reflect: false, type: "Object", attribute: "categories" },
      idCategorieChoisie: { reflect: false, type: "String", attribute: "id-categorie-choisie" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-liste-articles"),
  }}
/>

<script lang="ts">
  import ListeArticles from "$lib/composants/blog/ListeArticles.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<ListeArticles {...props}>
  <slot />
</ListeArticles>
