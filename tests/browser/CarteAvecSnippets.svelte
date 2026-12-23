<script lang="ts">
  import DsfrCard from "$lib/dsfr/DsfrCard.svelte";

  let imagePersonnalisee = $state(false);
  let clics = $state(0);
</script>

{#snippet image()}
  <span>Image personnalisée</span>
{/snippet}
{#snippet titre()}
  <span>Titre personnalisé</span>
{/snippet}
{#snippet badges()}
  <span>Badge de contenu</span>
{/snippet}
{#snippet tags()}
  <span>Tag de contenu</span>
{/snippet}
{#snippet contenu()}
  <span>Contenu complémentaire</span>
{/snippet}
{#snippet boutons()}
  <button type="button">Action secondaire</button>
{/snippet}
{#snippet liens()}
  <a href="/document">Lien complémentaire</a>
{/snippet}
{#snippet badgesEntete()}
  <span>Badge d’en-tête</span>
{/snippet}

<DsfrCard
  src="/image.svg"
  alt="Image de repli"
  imageSnippet={imagePersonnalisee ? image : undefined}
  titleSnippet={titre}
  actionMarkup="button"
  onclick={() => clics++}
  hasBadge
  badgesgroupSnippet={badges}
  hasDetailEnd
  contentendSnippet={contenu}
  hasButtons
  buttonsgroupSnippet={boutons}
  hasLinks
  linksgroupSnippet={liens}
  hasHeaderBadge
  headerbadgesSnippet={badgesEntete}
/>
<DsfrCard title="Carte avec tags" noLink hasTag tagsgroupSnippet={tags} />
<button type="button" onclick={() => (imagePersonnalisee = !imagePersonnalisee)}>
  Changer l’image
</button>
<p data-testid="clics">{clics}</p>
