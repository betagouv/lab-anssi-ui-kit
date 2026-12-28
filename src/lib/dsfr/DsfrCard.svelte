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
  import type { Snippet } from "svelte";
  import type { Size } from "$lib/types";
  import DsfrCardContent from "./DsfrCardContent.svelte";
  import {
    avecEnregistrementIdempotent,
    withIconsStyleSheet,
    setIconClass,
    setThemeable,
  } from "$lib/utilitaires";

  setThemeable($host());

  type CardSize = Extract<Size, "sm" | "md" | "lg">;

  export interface DsfrCardProps {
    /** Source de l'image */
    src?: string;
    /** L'alternative de l'image */
    alt?: string;
    /** Attribut 'id' de la carte */
    id?: string;
    /** Titre de la carte */
    title?: string;
    /** Si true, ajoute une description à la carte*/
    hasDescription?: boolean;
    /** Description de la carte */
    description?: string;
    /** Ajoute un texte de détail en haut de carte */
    hasDetailStart?: boolean;
    /** Texte de détail en haut de carte */
    detailStart?: string;
    /** Ajoute une icône dans le détail en haut de carte */
    hasDetailStartIcon?: boolean;
    /** Icône du détail en haut de carte */
    detailStartIcon?: string;
    /** Ajoute un texte de détail en bas de la carte */
    hasDetailEnd?: boolean;
    /** Texte de détail en bas de carte */
    detailEnd?: string;
    /** Ajoute une icône dans le détail en bas de la carte */
    hasDetailEndIcon?: boolean;
    /** Icône du détail en bas de carte */
    detailEndIcon?: string;
    /** Si true, ajoute des badges dans le contenu */
    hasBadge?: boolean;
    /** Si true, ajoute des tags dans le contenu */
    hasTag?: boolean;
    /** Niveau de titre de la carte (default: h3) */
    markup?: "h2" | "h3" | "h4" | "h5";
    /** Si true, agrandi la zone de clic à toute la carte */
    enlarge?: boolean;
    /** Balise de l'actionneur du composant (a, button) */
    actionMarkup?: "a" | "button";
    /** Attribut title de l'actionneur. Si blank = true, il est obligatoire et doit reprendre le titre suivi de la mention "- nouvelle fenêtre" */
    actionTitle?: string;
    /** URL de destination du lien */
    href?: string;
    /** Ajoute l'attribut target="_blank" pour ouvrir le lien dans une nouvelle fenêtre, nécessite l'ajout d'un attribut title "intitulé - nouvelle fenêtre" */
    blank?: boolean;
    /** Si true, absence d'actionneur */
    noLink?: boolean;
    /** Si true, retire le href du lien pour le désactiver ou ajoute l'attribut disabled sur le bouton */
    disabled?: boolean;
    /** Taille de la carte ("md" - default | "sm" | "lg"). */
    size?: CardSize;
    /** Si true, passe la carte en mode horizontal */
    horizontal?: boolean;
    /** Proportion de l'image par rapport au contenu en horizontal (par défaut 40% / 60%) */
    horizontalProportion?: "default" | "tier" | "half";
    /** Si true, ajoute un badge dans l'en-tête */
    hasHeaderBadge?: boolean;
    /** Ratio forcé de l'image */
    imageRatio?: "default" | "32x9" | "3x2" | "4x3" | "1x1" | "3x4" | "2x3";
    /** Si true, ajoute des boutons au pied de la carte */
    hasButtons?: boolean;
    /** Si true, ajoute des liens au pied de la carte */
    hasLinks?: boolean;
    /** Variations ésthétiques de la carte */
    variations?: "none" | "grey" | "no-border" | "no-background" | "shadow";
    /** Si true, passe la carte en mode téléchargement */
    download?: boolean;
    /** Si true, masque l'icône de l'actionneur (flèche, téléchargement…) */
    noIcon?: boolean;
    /** Si true, ajoute une icône de téléchargement à côté du titre */
    hasDownloadIcon?: boolean;
    /** Ajoute l'attribut hreflang au lien, pour définir la langue du document lié (Ex: 'fr') */
    lang?: string;
    /** Titre personnalisé (Svelte) */
    titleSnippet?: Snippet;
    /** Illustration personnalisée (Svelte) */
    imageSnippet?: Snippet;
    /** Badges du contenu (Svelte) */
    badgesgroupSnippet?: Snippet;
    /** Tags du contenu (Svelte) */
    tagsgroupSnippet?: Snippet;
    /** Contenu complémentaire (Svelte) */
    contentendSnippet?: Snippet;
    /** Boutons du pied de carte (Svelte) */
    buttonsgroupSnippet?: Snippet;
    /** Liens du pied de carte (Svelte) */
    linksgroupSnippet?: Snippet;
    /** Badges de l’en-tête (Svelte) */
    headerbadgesSnippet?: Snippet;
    /** Callback appelé lors du clic sur le titre */
    onclick?: (event: MouseEvent) => void;
  }

  let {
    id,
    actionTitle,
    title,
    hasDescription,
    description,
    hasDetailStart = false,
    detailStart,
    hasDetailStartIcon = false,
    detailStartIcon,
    hasDetailEnd = false,
    detailEnd,
    hasDetailEndIcon = false,
    detailEndIcon,
    markup = "h3",
    hasBadge = false,
    hasTag = false,
    enlarge,
    actionMarkup = "a",
    href,
    blank = false,
    noLink = false,
    disabled = false,
    size = "md",
    horizontal = false,
    horizontalProportion = "default",
    src,
    alt = "",
    hasHeaderBadge = false,
    imageRatio = "default",
    hasButtons = false,
    hasLinks = false,
    variations = "none",
    download = false,
    noIcon = false,
    lang,
    hasDownloadIcon = false,
    titleSnippet,
    imageSnippet,
    badgesgroupSnippet,
    tagsgroupSnippet,
    contentendSnippet,
    buttonsgroupSnippet,
    linksgroupSnippet,
    headerbadgesSnippet,
    onclick,
  }: DsfrCardProps = $props();

  const enlargeClass = $derived.by(() => {
    if (actionMarkup === "button") return "fr-enlarge-button";

    return enlarge && "fr-enlarge-link";
  });
  const detailStartIconClass = $derived.by(() => {
    return hasDetailStartIcon && detailStartIcon && setIconClass(detailStartIcon);
  });
  const detailEndIconClass = $derived.by(() => {
    return hasDetailEndIcon && detailEndIcon && setIconClass(detailEndIcon);
  });
  const sizeClass = $derived(`fr-card--${size}`);
  const horizontalClass = $derived.by(() => horizontal && "fr-card--horizontal");
  const horizontalProportionClass = $derived.by(() => {
    return horizontal && horizontalProportion && `fr-card--horizontal-${horizontalProportion}`;
  });
  const imageRatioClass = $derived(`fr-ratio-${imageRatio}`);
  const variationsClass = $derived(`fr-card--${variations}`);
  const downloadClass = $derived.by(() => download && "fr-card--download");
  const noIconClass = $derived.by(() => noIcon && "fr-card--no-icon");
  const downloadIconClass = $derived.by(() => hasDownloadIcon && "fr-card--download-icon");
</script>

<div
  {id}
  class={[
    "fr-card",
    enlargeClass,
    downloadClass,
    noIconClass,
    horizontalClass,
    horizontalProportionClass,
    sizeClass,
    variationsClass,
    downloadIconClass,
  ]}
>
  <div class="fr-card__body">
    <div class="fr-card__content">
      <svelte:element this={markup} class="fr-card__title">
        {#if noLink}
          {#if titleSnippet}
            <DsfrCardContent content={titleSnippet} />
          {:else}
            {title}
          {/if}
        {:else}
          <svelte:element
            this={actionMarkup}
            href={actionMarkup === "a" && !disabled ? href : undefined}
            target={actionMarkup === "a" && blank ? "_blank" : undefined}
            aria-disabled={actionMarkup === "a" && disabled ? "true" : undefined}
            role={actionMarkup === "a" && disabled ? "link" : undefined}
            type={actionMarkup === "button" ? "button" : undefined}
            disabled={actionMarkup === "button" && disabled ? true : undefined}
            hreflang={actionMarkup === "a" && lang ? lang : undefined}
            title={actionTitle}
            onclick={disabled ? undefined : onclick}
          >
            {#if titleSnippet}
              <DsfrCardContent content={titleSnippet} />
            {:else}
              {title}
            {/if}
          </svelte:element>
        {/if}
      </svelte:element>
      {#if hasDescription}
        <p class="fr-card__desc">{description}</p>
      {/if}
      {#if hasDetailStart || hasBadge || hasTag}
        <div class="fr-card__start">
          {#if hasBadge && !hasTag && ($$slots.badgesgroup || badgesgroupSnippet)}
            {#if badgesgroupSnippet}
              <DsfrCardContent content={badgesgroupSnippet} />
            {:else}
              <slot name="badgesgroup" />
            {/if}
          {/if}
          {#if hasTag && !hasBadge && ($$slots.tagsgroup || tagsgroupSnippet)}
            {#if tagsgroupSnippet}
              <DsfrCardContent content={tagsgroupSnippet} />
            {:else}
              <slot name="tagsgroup" />
            {/if}
          {/if}
          {#if hasDetailStart && detailStart}
            <p class={["fr-card__detail", detailStartIconClass]}>{detailStart}</p>
          {/if}
        </div>
      {/if}
      {#if hasDetailEnd}
        <div class="fr-card__end">
          {#if contentendSnippet}
            <DsfrCardContent content={contentendSnippet} />
          {:else}
            <slot name="contentend" />
          {/if}

          {#if detailEnd}
            <p class={["fr-card__detail", detailEndIconClass]}>{detailEnd}</p>
          {/if}
        </div>
      {/if}
    </div>
    {#if hasButtons || hasLinks}
      <div class="fr-card__footer">
        {#if hasButtons}
          {#if buttonsgroupSnippet}
            <DsfrCardContent content={buttonsgroupSnippet} />
          {:else}
            <slot name="buttonsgroup" />
          {/if}
        {/if}
        {#if hasLinks}
          {#if linksgroupSnippet}
            <DsfrCardContent content={linksgroupSnippet} />
          {:else}
            <slot name="linksgroup" />
          {/if}
        {/if}
      </div>
    {/if}
  </div>
  {#if src || $$slots.image || imageSnippet}
    <div class={["fr-card__header", { "fr-card__header--custom-badges": !!headerbadgesSnippet }]}>
      <div class="fr-card__img">
        {#if imageSnippet}
          <DsfrCardContent content={imageSnippet} />
        {:else}
          <slot name="image">
            <img class={["fr-responsive-img", imageRatioClass]} {src} {alt} />
          </slot>
        {/if}
      </div>
      {#if hasHeaderBadge}
        {#if headerbadgesSnippet}
          <div class="fr-card__header-badges">
            <DsfrCardContent content={headerbadgesSnippet} />
          </div>
        {:else}
          <slot name="headerbadges" />
        {/if}
      {/if}
    </div>
  {/if}
</div>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/link";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/button";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/cursor";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/disabled";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/enlarge";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/heading";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/tap-highlight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/icon/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/media/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/spacing/module/margin";
  @import "@gouvfr/dsfr/src/dsfr/core/style/spacing/module/elevation";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/link/link.main.css";
  @import "@gouvfr/dsfr/dist/component/card/card.main.css";

  @include set-shadow-host();
  @include set-dsfr-sizing("card") {
    height: 100%;

    &__header:not(.fr-card__header--custom-badges) :global(.fr-badges-group),
    &__header-badges,
    :global(::slotted([slot="headerbadges"])) {
      left: 0;
      padding: 0.75rem;
      position: absolute;
      top: 0;
    }

    &--download-icon {
      .fr-card__title {
        a::after,
        button::after {
          flex: 0 0 auto;
          display: inline-block;
          vertical-align: calc((0.75em - var(--icon-size)) * 0.5);
          background-color: currentColor;
          width: var(--icon-size);
          height: var(--icon-size);
          -webkit-mask-size: 100% 100%;
          mask-size: 100% 100%;
          -webkit-mask-image: url("../../icons/system/download-line.svg");
          mask-image: url("../../icons/system/download-line.svg");
          content: "";
        }
      }
    }

    &--no-icon {
      .fr-card__title {
        a::after,
        button::after {
          display: none;
        }
      }
    }
  }
</style>
