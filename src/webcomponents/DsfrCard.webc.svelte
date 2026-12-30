<svelte:options
  customElement={{
    props: {
      src: { attribute: "src", type: "String" },
      alt: { attribute: "alt", type: "String" },
      id: { attribute: "id", type: "String" },
      title: { attribute: "title", type: "String" },
      hasDescription: { attribute: "has-description", type: "Boolean" },
      description: { attribute: "description", type: "String" },
      hasDetailStart: { attribute: "has-detail-start", type: "Boolean" },
      detailStart: { attribute: "detail-start", type: "String" },
      hasDetailStartIcon: { attribute: "has-detail-start-icon", type: "Boolean" },
      detailStartIcon: { attribute: "detail-start-icon", type: "String" },
      hasDetailEnd: { attribute: "has-detail-end", type: "Boolean" },
      detailEnd: { attribute: "detail-end", type: "String" },
      hasDetailEndIcon: { attribute: "has-detail-end-icon", type: "Boolean" },
      detailEndIcon: { attribute: "detail-end-icon", type: "String" },
      markup: { attribute: "markup", type: "String" },
      hasBadge: { attribute: "has-badge", type: "Boolean" },
      hasTag: { attribute: "has-tag", type: "Boolean" },
      enlarge: { attribute: "enlarge", type: "Boolean" },
      actionMarkup: { attribute: "action-markup", type: "String" },
      actionTitle: { attribute: "action-title", type: "String" },
      href: { attribute: "href", type: "String" },
      blank: { attribute: "blank", type: "Boolean" },
      noLink: { attribute: "no-link", type: "Boolean" },
      disabled: { attribute: "disabled", type: "Boolean" },
      size: { attribute: "size", type: "String" },
      horizontal: { attribute: "horizontal", type: "Boolean" },
      horizontalProportion: { attribute: "horizontal-proportion", type: "String" },
      hasHeaderBadge: { attribute: "has-header-badge", type: "Boolean" },
      imageRatio: { attribute: "image-ratio", type: "String" },
      hasButtons: { attribute: "has-buttons", type: "Boolean" },
      hasLinks: { attribute: "has-links", type: "Boolean" },
      variations: { attribute: "variations", type: "String" },
      download: { attribute: "download", type: "Boolean" },
      noIcon: { attribute: "no-icon", type: "Boolean" },
      lang: { attribute: "lang", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-card", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrCard from "$lib/dsfr/DsfrCard.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<DsfrCard {...props}>
  <slot name="badgesgroup" slot="badgesgroup" />
  <slot name="tagsgroup" slot="tagsgroup" />
  <slot name="contentend" slot="contentend" />
  <slot name="buttonsgroup" slot="buttonsgroup" />
  <slot name="linksgroup" slot="linksgroup" />
  <slot name="image" slot="image" />
  <slot name="headerbadges" slot="headerbadges" />
</DsfrCard>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();

  :global(::slotted([slot="headerbadges"])) {
    left: 0;
    padding: 0.75rem;
    position: absolute;
    top: 0;
  }
</style>
