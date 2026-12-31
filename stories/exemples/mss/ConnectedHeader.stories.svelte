<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import {
    headerArgTypes,
    headerArgs,
  } from "@gouvfr/dsfr/src/dsfr/component/header/template/stories/header-arg-types";

  import "@gouvfr/dsfr/example/img/placeholder.9x16.png";

  import DsfrHeader from "$lib/dsfr/DsfrHeader.svelte";
  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";
  import DsfrUser from "$lib/dsfr/DsfrUser.svelte";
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
      fluid: true,
    },
    tags: ["!autodocs", "!test"],
  });

  type Args = ComponentProps<DsfrHeader>;
</script>

<Story name="Header MSS (connecté)">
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
        <!-- *************************************************************************
          [AFFICHAGE MOBILE]
        ************************************************************************** -->

        <!-- (Mobile) Le bouton "Suite Cyber" se place avant le burger menu -->
        <SuiteCyber sourceUtm="mon-service-lab-anssi" slot="beforenavbarbuttons" />

        <!-- (Mobile) Tools links -->
        <div class="header-mss-conected" slot="modalToolLinks">
          <!-- Bouton "Notifications" -->
          <DsfrButton
            label="Notifications"
            kind="tertiary-no-outline"
            hasIcon
            icon="notification-3-line"
            size="sm"
            data-themeable="false"
          />

          <!-- Entête connecté -->
          <DsfrUser
            userName="Nom prénom"
            userEmail="adresse-électronique@utilisateur.fr"
            buttonLabel="Mon espace"
            buttonIcon="account-circle-fill"
            collapseId="user-menu-collapse"
            buttonId="user-menu-btn"
            hasLogout
            links={[
              { label: "Mon tableau de bord", href: "#dashboard" },
              { label: "Mettre à jour mon profil", href: "#profil" },
            ]}
          />
        </div>

        <!-- *************************************************************************
          [AFFICHAGE DESKTOP]
        ************************************************************************** -->

        <!-- (Desktop) Tools links -->
        <div class="header-mss-conected" slot="toolLinks">
          <!-- Bouton "Notifications" -->
          <DsfrButton
            label="Notifications"
            kind="tertiary-no-outline"
            hasIcon
            icon="notification-3-line"
            size="sm"
            data-themeable="false"
          />

          <!-- Bouton "Suite Cyber" -->
          <SuiteCyber sourceUtm="mon-service-lab-anssi" />

          <!-- Entête connecté -->
          <DsfrUser
            userName="Nom prénom"
            userEmail="adresse-électronique@utilisateur.fr"
            buttonLabel="Mon espace"
            buttonIcon="account-circle-fill"
            collapseId="user-menu-collapse"
            buttonId="user-menu-btn"
            hasLogout
            links={[
              { label: "Mon tableau de bord", href: "#dashboard" },
              { label: "Mettre à jour mon profil", href: "#profil" },
            ]}
          />
        </div>
      </DsfrHeader>
    </div>

    <style>
      .header-mss-conected {
        display: flex;
        flex-direction: column;
        gap: 8px;

        @media (min-width: 62em) {
          align-items: center;
          flex-direction: row;
          justify-content: flex-end;
        }
      }
    </style>
  {/snippet}
</Story>
