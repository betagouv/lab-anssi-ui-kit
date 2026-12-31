<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import {
    headerArgTypes,
    headerArgs,
  } from "@gouvfr/dsfr/src/dsfr/component/header/template/stories/header-arg-types";

  import PlaceholderPortrait from "@gouvfr/dsfr/example/img/placeholder.9x16.png";

  import DsfrHeader from "$lib/dsfr/DsfrHeader.svelte";
  import DsfrBadge from "$lib/dsfr/DsfrBadge.svelte";
  import DsfrCard from "$lib/dsfr/DsfrCard.svelte";
  import SuiteCyber from "$lib/composants/SuiteCyber.svelte";

  const { Story } = defineMeta({
    title: "Exemples/LAB - MSS",
    component: DsfrHeader,
    argTypes: headerArgTypes,
    args: {
      ...headerArgs,
      brandService: "MonServiceSécurisé",
      hasBrandTagline: true,
      brandTagline: "Innovation ANSSI",
      brandLogoTitle: "République<br>Française",
      brandLinkId: "mss-brand-link",
      hasBrandOperator: true,
      brandOperatorAlt: "Logo ANSSI",
      brandOperatorSrc: "https://upload.wikimedia.org/wikipedia/fr/3/31/Anssi.png",
      brandOperatorStyle: "width: 64px",
      brandLinkTitle: "Retour à l'accueil du site - MonServiceSécurisé - République Française",
      hasToolLinks: true,
      toolLinks: [
        {
          label: "S'inscrire",
          markup: "button",
        },
        {
          label: "Me connecter",
          markup: "button",
          icon: "account-circle-fill",
        },
      ],
      navigationItems: [
        { id: "menu-1", label: "Accueil", href: "#", type: "link" },
        {
          id: "menu-2",
          label: "Promouvoir",
          type: "menu",
          collapsable: true,
          collapseId: "menu-2",
          items: [
            { id: "menu-1-1", label: "Promouvoir MonServiceSécurisé", href: "#", type: "link" },
            { id: "menu-1-2", label: "Devenir Ambassadeur/rice", href: "#", type: "link" },
          ],
        },
        { id: "menu-3", label: "Co-construire MonServiceSécurisé", href: "#", type: "link" },
        { id: "menu-4", label: "Conseils Cyber", href: "#", type: "link" },
        { id: "menu-5", label: "L'homologation simplifiée", href: "#", type: "link" },
      ],
      navigationItemsMegaMenuSlot: [
        {
          label: "Protéger mon organisation",
          type: "mega-menu",
          collapsable: true,
          collapseId: "menu-proteger",
          rich: true,
        },
        { label: "Directive NIS2", href: "#" },
        { label: "Catalogue Cyber", href: "#" },
        { label: "Test de maturité cyber", href: "#" },
        {
          label: "Contact utiles",
          type: "menu",
          collapsable: true,
          collapseId: "menus-contacts",
          items: [
            { label: "Contacts cyber", href: "#" },
            { label: "Prestataires qualifiés et labellisés", href: "#" },
          ],
        },
        { label: "Financements", href: "#" },
      ],
    },
    tags: ["!autodocs", "!test"],
  });

  type Args = ComponentProps<DsfrHeader>;
</script>

<Story name="Header MSS (non connecté)">
  {#snippet template(args: Args)}
    <div class="mss-header-container">
      <DsfrHeader
        id={args.id}
        isMourning={args.isMourning}
        menuId={args.menuId}
        menuModalId={args.menuModalId}
        hasToolLinks={args.hasToolLinks}
        toolLinks={args.toolLinks}
        duplicateToolLinks={args.duplicateToolLinks}
        hasTranslate={args.hasTranslate}
        translateId={args.translateId}
        translateCollapseId={args.translateCollapseId}
        translateButtonTitle={args.translateButtonTitle}
        translateButtonKind={args.translateButtonKind}
        translateLanguages={args.translateLanguages}
        hasSearch={args.hasSearch}
        searchId={args.searchId}
        searchModalId={args.searchModalId}
        searchBtnId={args.searchBtnId}
        searchInputId={args.searchInputId}
        searchLabel={args.searchLabel}
        searchPlaceholder={args.searchPlaceholder}
        searchTitle={args.searchTitle}
        brandLogoTitle={args.brandLogoTitle}
        brandService={args.brandService}
        hasBrandTagline={args.hasBrandTagline}
        brandTagline={args.brandTagline}
        brandLinkId={args.brandLinkId}
        brandLinkTitle={args.brandLinkTitle}
        brandLinkHref={args.brandLinkHref}
        hasBrandOperator={args.hasBrandOperator}
        brandOperatorAlt={args.brandOperatorAlt}
        brandOperatorSrc={args.brandOperatorSrc}
        brandOperatorStyle={args.brandOperatorStyle}
        hasNavigation={args.hasNavigation}
        navigationId={args.navigationId}
        navigationAriaLabel={args.navigationAriaLabel}
        navigationItems={args.navigationItems}
        hasHeaderTag={args.hasHeaderTag}
        fluid={args.fluid}
      >
        <!-- (Mobile) Le bouton "Suite Cyber" se place avant le burger menu -->
        <SuiteCyber sourceUtm="mon-service-lab-anssi" slot="beforenavbarbuttons" />

        <!-- (Desktop) Le bouton "Suite Cyber" se place avant les "tools links" -->
        <SuiteCyber sourceUtm="mon-service-lab-anssi" slot="beforetoolslinks" />
      </DsfrHeader>
    </div>
  {/snippet}
</Story>

<Story name="Header MSS (avec mega menu)">
  {#snippet template(args: Args)}
    <div class="mss-header-container">
      <DsfrHeader
        id={args.id}
        isMourning={args.isMourning}
        menuId={args.menuId}
        menuModalId={args.menuModalId}
        hasToolLinks={args.hasToolLinks}
        toolLinks={args.toolLinks}
        duplicateToolLinks={args.duplicateToolLinks}
        hasTranslate={args.hasTranslate}
        translateId={args.translateId}
        translateCollapseId={args.translateCollapseId}
        translateButtonTitle={args.translateButtonTitle}
        translateButtonKind={args.translateButtonKind}
        translateLanguages={args.translateLanguages}
        hasSearch={args.hasSearch}
        searchId={args.searchId}
        searchModalId={args.searchModalId}
        searchBtnId={args.searchBtnId}
        searchInputId={args.searchInputId}
        searchLabel={args.searchLabel}
        searchPlaceholder={args.searchPlaceholder}
        searchTitle={args.searchTitle}
        brandLogoTitle={args.brandLogoTitle}
        brandService={args.brandService}
        hasBrandTagline={args.hasBrandTagline}
        brandTagline={args.brandTagline}
        brandLinkId={args.brandLinkId}
        brandLinkTitle={args.brandLinkTitle}
        brandLinkHref={args.brandLinkHref}
        hasBrandOperator={args.hasBrandOperator}
        brandOperatorAlt={args.brandOperatorAlt}
        brandOperatorSrc={args.brandOperatorSrc}
        brandOperatorStyle={args.brandOperatorStyle}
        hasNavigation={args.hasNavigation}
        navigationId={args.navigationId}
        navigationAriaLabel={args.navigationAriaLabel}
        navigationItems={args.navigationItemsMegaMenuSlot}
        hasHeaderTag={args.hasHeaderTag}
        fluid={args.fluid}
      >
        <!-- (Mobile) Le bouton "Suite Cyber" se place avant le burger menu -->
        <SuiteCyber sourceUtm="mon-service-lab-anssi" slot="beforenavbarbuttons" />

        <!-- (Desktop) Le bouton "Suite Cyber" se place avant les "tools links" -->
        <SuiteCyber sourceUtm="mon-service-lab-anssi" slot="beforetoolslinks" />

        <div slot="menu-proteger-0" class="slot-content">
          <div class="mega-menu-main">
            <h2 class="mega-menu-main__title">Lorem ipsum dolor sit amet, consectetur</h2>
            <p class="mega-menu-main__description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ultricies purus a erat
              molestie finibus. Cras finibus sem dui, vel consectetur elit dignissim ut. Vestibulum
              nec finibus sapien.
            </p>
          </div>

          <DsfrCard
            title="Parcours de sécurisation : préparez-vous progressivement à NIS 2"
            hasDescription
            description="Un parcours pensé pour les organisations qui souhaitent aller plus loin dans leur démarche de sécurisation, notamment si elles sont concernées..."
            href="#"
            hasHeaderBadge
            src={PlaceholderPortrait}
          >
            <DsfrBadge
              slot="headerbadges"
              label="Recommandé pour"
              type="accent"
              accent="yellow-tournesol"
              size="sm"
            />
          </DsfrCard>
          <DsfrCard
            title="Cyberdépart : une liste d'actions simples pour réduire les riques les plus fréquents"
            hasDescription
            description="Une liste d'actions adaptées aux organisations qui débutent en cybersécurité, qui disposent de peu de temps ou qui souhaitent mettre en place les..."
            href="#"
            hasHeaderBadge
            src={PlaceholderPortrait}
          >
            <DsfrBadge
              slot="headerbadges"
              label="Recommandé pour"
              type="accent"
              accent="yellow-tournesol"
              size="sm"
            />
          </DsfrCard>
        </div>
      </DsfrHeader>
    </div>

    <style>
      .slot-content {
        display: flex;
        gap: 1.5rem;
      }

      .mega-menu-main__title {
        font-size: 28px;
        line-height: 36px;
        font-weight: 700;
        margin-block: 0 24px;
      }

      .mega-menu-main__description {
        margin-block: 0;
        font-size: 16px;
        line-height: 24px;
      }
    </style>
  {/snippet}
</Story>
