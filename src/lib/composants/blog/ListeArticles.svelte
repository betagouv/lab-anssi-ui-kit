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
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";
  import type { CategoriesArticle, ResumeArticle } from "$lib/types";
  import CarteArticle from "$lib/composants/blog/CarteArticle.svelte";
  import ListeDeroulante from "$lib/composants/blog/ListeDeroulante.svelte";

  export interface ListeArticlesProps {
    articles: ResumeArticle[];
    categories: CategoriesArticle;
    idCategorieChoisie?: string;
  }

  let {
    articles,
    categories,
    idCategorieChoisie = $bindable("tous"),
  }: ListeArticlesProps = $props();

  const optionsFiltrage = $derived([
    { label: "Tous les articles", valeur: "tous" },
    ...Object.entries(categories).map(([idCategorie, donnees]) => ({
      label: donnees.label,
      valeur: idCategorie,
    })),
  ]);

  let articlesVisibles = $derived(
    idCategorieChoisie === "tous"
      ? articles
      : articles.filter((a) => a.idCategorie === idCategorieChoisie),
  );
</script>

<div class="liste-articles">
  <ListeDeroulante bind:valeur={idCategorieChoisie} options={optionsFiltrage} />
  <h2>
    {idCategorieChoisie === "tous" ? "Tous les articles" : categories[idCategorieChoisie].label}
  </h2>
  <div class="conteneur-articles">
    {#each articlesVisibles as article, index (index)}
      <CarteArticle {article} categorie={categories[article.idCategorie]} />
    {/each}
  </div>
</div>

<style lang="scss">
  .liste-articles {
    padding: 48px 16px;
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 32px;

    @include a-partir-de(desktop) {
      padding: 48px 24px;
    }

    h2 {
      margin: 0;
      color: $texte-defaut;
      font-size: 1.75rem;
      font-style: normal;
      font-weight: 700;
      line-height: 2.25rem;
    }

    .conteneur-articles {
      gap: 16px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
    }
  }
</style>
