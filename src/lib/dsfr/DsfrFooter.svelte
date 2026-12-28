<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      isMourning: { attribute: "is-mourning", type: "Boolean" },
      brandLogoTitle: { attribute: "brand-logo-title", type: "String" },
      brandLinkTitle: { attribute: "brand-link-title", type: "String" },
      brandLinkHref: { attribute: "brand-link-href", type: "String" },
      brandLinkId: { attribute: "brand-link-id", type: "String" },
      hasBrandOperator: { attribute: "has-brand-operator", type: "Boolean" },
      brandOperatorAlt: { attribute: "brand-operator-alt", type: "String" },
      brandOperatorSrc: { attribute: "brand-operator-src", type: "String" },
      brandOperatorStyle: { attribute: "brand-operator-style", type: "String" },
      hasDescription: { attribute: "has-description", type: "Boolean" },
      contentDescription: { attribute: "content-description", type: "String" },
      hasPartners: { attribute: "has-partners", type: "Boolean" },
      partnerTitle: { attribute: "partner-title", type: "String" },
      mainPartnerSrc: { attribute: "main-partner-src", type: "String" },
      mainPartnerHref: { attribute: "main-partner-href", type: "String" },
      mainPartnerAlt: { attribute: "main-partner-alt", type: "String" },
      mainPartnerStyle: { attribute: "main-partner-style", type: "String" },
      subPartners: { attribute: "sub-partners", type: "Array" },
      bottomLinks: { attribute: "bottom-links", type: "Array" },
      bottomCopyright: { attribute: "bottom-copyright", type: "String" },
      compact: { attribute: "compact", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-footer"),
  }}
/>

<script lang="ts">
  import type { Snippet } from "svelte";
  import SnippetContent from "./DsfrCardContent.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host(), false);

  type ContentLink = {
    label: string;
    href: string;
    blank: boolean;
    attributes?: { [key: string]: string };
  };
  type SubPartner = {
    src: string;
    href: string;
    alt?: string;
    style?: string;
  };
  type BottomLink = {
    label: string;
    href: string;
    markup: string;
  };

  export interface DsfrFooterProps {
    /** Attribut id du pied de page */
    id?: string;
    /** Passe le footer en mode deuil */
    isMourning?: boolean;
    /** Intitulé du logo */
    brandLogoTitle?: string;
    /** Attribut title du lien du bloc marque */
    brandLinkTitle?: string;
    /** Lien du bloc marque */
    brandLinkHref?: string;
    /** Attribut id du lien du bloc marque */
    brandLinkId?: string;
    /** Ajoute un logo opérateur dans le bloc marque */
    hasBrandOperator?: boolean;
    /** Texte alternatif du logo opérateur */
    brandOperatorAlt?: string;
    /** Chemin de l'image du logo opérateur */
    brandOperatorSrc?: string;
    /** Attribut style du logo opérateur (permet de définir la taille) */
    brandOperatorStyle?: string;
    /** Ajoute une description */
    hasDescription?: boolean;
    /** Texte de description */
    contentDescription?: string;
    /** Affiche le bloc partenaires */
    hasPartners?: boolean;
    /** Intitulé du bloc partenaires */
    partnerTitle: string;
    /** Chemin ver l'image du partenaire principal */
    mainPartnerSrc?: string;
    /** Lien du partenaire principal */
    mainPartnerHref?: string;
    /** Texte alternatif de l'image du partenaire principal */
    mainPartnerAlt?: string;
    /** Attribut style du partenaire principal (permet de définir la taille) */
    mainPartnerStyle?: string;
    /** Liste des partenaires secondaires */
    subPartners?: SubPartner[];
    /** Liste des liens du bloc du bas */
    bottomLinks?: BottomLink[];
    /** Texte de droits d'auteur */
    bottomCopyright?: string;
    /** Affiche uniquement le bloc du bas */
    compact?: boolean;
    /** Contenu personnalisé pour le slot description. */
    descriptionSnippet?: Snippet;
  }

  let {
    id,
    isMourning,
    brandLogoTitle = "République<br>Française",
    brandLinkTitle,
    brandLinkHref,
    brandLinkId,
    hasBrandOperator,
    brandOperatorAlt = "",
    brandOperatorSrc,
    brandOperatorStyle,
    hasDescription,
    contentDescription,
    hasPartners,
    partnerTitle,
    mainPartnerSrc,
    mainPartnerHref,
    mainPartnerAlt = "",
    mainPartnerStyle,
    subPartners,
    bottomLinks,
    bottomCopyright,
    compact,
    descriptionSnippet,
  }: DsfrFooterProps = $props();

  /** Liste des liens (non modifiables) */
  const contentLinks: ContentLink[] = [
    {
      label: "info.gouv.fr",
      href: "https://info.gouv.fr",
      blank: true,
      attributes: { title: "info.gouv.fr - nouvelle fenêtre" },
    },
    {
      label: "service-public.gouv.fr",
      href: "https://service-public.gouv.fr",
      blank: true,
      attributes: { title: "service-public.gouv.fr - nouvelle fenêtre" },
    },
    {
      label: "legifrance.gouv.fr",
      href: "https://legifrance.gouv.fr",
      blank: true,
      attributes: { title: "legifrance.gouv.fr - nouvelle fenêtre" },
    },
    {
      label: "data.gouv.fr",
      href: "https://data.gouv.fr",
      blank: true,
      attributes: { title: "data.gouv.fr - nouvelle fenêtre" },
    },
  ];

  $effect(() => {
    const rootElement = $host() ?? document.documentElement;

    if (isMourning) {
      rootElement.setAttribute("data-fr-mourning", "");
    } else {
      rootElement.removeAttribute("data-fr-mourning");
    }
  });
</script>

<footer class={["fr-footer", { "fr-footer--compact": compact }]} role="contentinfo" {id}>
  <div class="fr-container">
    {#if !compact}
      <div class="fr-footer__body">
        <div class="fr-footer__brand fr-enlarge-link">
          {#if hasBrandOperator}
            <!-- eslint-disable-next-line svelte/no-at-html-tags -->
            <p class="fr-logo">{@html brandLogoTitle}</p>
            <a
              id={brandLinkId}
              title={brandLinkTitle}
              href={brandLinkHref}
              class="fr-footer__brand-link"
            >
              <img
                class="fr-footer__logo"
                style={brandOperatorStyle}
                src={brandOperatorSrc}
                alt={brandOperatorAlt}
              />
            </a>
          {:else}
            <a id={brandLinkId} title={brandLinkTitle} href={brandLinkHref}>
              <!-- eslint-disable-next-line svelte/no-at-html-tags -->
              <p class="fr-logo">{@html brandLogoTitle}</p>
            </a>
          {/if}
        </div>
        <div class="fr-footer__content">
          {#if hasDescription}
            {#if descriptionSnippet}
              <SnippetContent content={descriptionSnippet} />
            {:else if $$slots.description}
              <slot name="description"></slot>
            {:else if contentDescription}
              <p class="fr-footer__content-desc">
                <!-- eslint-disable-next-line svelte/no-at-html-tags -->
                {@html contentDescription}
              </p>
            {/if}
          {/if}
          {#if contentLinks.length > 0}
            <ul class="fr-footer__content-list">
              {#each contentLinks as link, index (link.href)}
                <li class="fr-footer__content-item">
                  <a
                    title={link.attributes?.title}
                    id={"footer__content-link-" + index}
                    href={link.href}
                    target={link.blank ? "_blank" : "_self"}
                    rel={link.blank ? "noopener external" : undefined}
                    class="fr-footer__content-link"
                  >
                    {link.label}
                  </a>
                </li>
              {/each}
            </ul>
          {/if}
        </div>
      </div>
      {#if hasPartners}
        <div class="fr-footer__partners">
          <h2 class="fr-footer__partners-title">{partnerTitle}</h2>
          <div class="fr-footer__partners-logos">
            <div class="fr-footer__partners-main">
              <a class="fr-footer__partners-link" href={mainPartnerHref}>
                <img
                  class="fr-footer__logo"
                  style={mainPartnerStyle}
                  src={mainPartnerSrc}
                  alt={mainPartnerAlt}
                />
              </a>
            </div>
            {#if subPartners && subPartners.length > 0}
              <div class="fr-footer__partners-sub">
                <ul>
                  {#each subPartners as link, index (index)}
                    <li>
                      <a class="fr-footer__partners-link" href={link.href}>
                        <img
                          class="fr-footer__logo"
                          style={link.style}
                          src={link.src}
                          alt={link.alt}
                        />
                      </a>
                    </li>
                  {/each}
                </ul>
              </div>
            {/if}
          </div>
        </div>
      {/if}
    {/if}
    <div class="fr-footer__bottom">
      {#if bottomLinks && bottomLinks.length > 0}
        <ul class="fr-footer__bottom-list">
          {#each bottomLinks as link, index (index)}
            <li class="fr-footer__bottom-item">
              <a
                id={"footer__bottom-link-" + index}
                href={link.href}
                class="fr-footer__bottom-link"
              >
                {link.label}
              </a>
            </li>
          {/each}
        </ul>
      {/if}
      {#if bottomCopyright}
        <div class="fr-footer__bottom-copy">
          <!-- eslint-disable-next-line svelte/no-at-html-tags -->
          <p>{@html bottomCopyright}</p>
        </div>
      {/if}
    </div>
  </div>
</footer>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/link";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/enlarge";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/heading";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/list";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/tap-highlight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/grid/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/outdated";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/logo/logo.main.css";
  @import "@gouvfr/dsfr/dist/component/footer/footer.main.css";

  @include set-shadow-host();
  @include set-dsfr-sizing("footer") {
    &--compact {
      padding-top: 0;

      .fr-footer__bottom {
        box-shadow: none;
        margin-top: 0;
      }
    }

    &__logo {
      --border-default-grey: transparent;
    }

    :global(::slotted([slot="description"])) {
      font-size: 0.875rem;
      line-height: 1.5rem;
    }

    &__partners-sub {
      ul {
        @include respond-from("sm") {
          align-items: center;
        }
      }

      .fr-footer__logo {
        max-width: 100%;
      }
    }
  }
</style>
