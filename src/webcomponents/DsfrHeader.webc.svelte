<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      isMourning: { attribute: "is-mourning", type: "Boolean" },
      menuId: { attribute: "menu-id", type: "String" },
      menuModalId: { attribute: "menu-modal-id", type: "String" },
      hasToolLinks: { attribute: "has-tool-links", type: "Boolean" },
      toolLinks: { attribute: "tool-links", type: "Object" },
      duplicateToolLinks: { attribute: "duplicate-tool-links", type: "Boolean" },
      hasTranslate: { attribute: "has-translate", type: "Boolean" },
      translateId: { attribute: "translate-id", type: "String" },
      translateCollapseId: { attribute: "translate-collapse-id", type: "String" },
      translateButtonTitle: { attribute: "translate-button-title", type: "String" },
      translateButtonKind: { attribute: "translate-button-kind", type: "String" },
      translateLanguages: { attribute: "translate-languages", type: "Object" },
      hasSearch: { attribute: "has-search", type: "Boolean" },
      searchId: { attribute: "search-id", type: "String" },
      searchModalId: { attribute: "search-modal-id", type: "String" },
      searchBtnId: { attribute: "search-btn-id", type: "String" },
      searchInputId: { attribute: "search-input-id", type: "String" },
      searchLabel: { attribute: "search-label", type: "String" },
      searchPlaceholder: { attribute: "search-placeholder", type: "String" },
      searchTitle: { attribute: "search-title", type: "String" },
      brandLogoTitle: { attribute: "brand-logo-title", type: "String" },
      brandService: { attribute: "brand-service", type: "String" },
      hasBrandTagline: { attribute: "has-brand-tagline", type: "Boolean" },
      brandTagline: { attribute: "brand-tagline", type: "String" },
      brandLinkId: { attribute: "brand-link-id", type: "String" },
      brandLinkTitle: { attribute: "brand-link-title", type: "String" },
      brandLinkHref: { attribute: "brand-link-href", type: "String" },
      hasBrandOperator: { attribute: "has-brand-operator", type: "Boolean" },
      brandOperatorAlt: { attribute: "brand-operator-alt", type: "String" },
      brandOperatorSrc: { attribute: "brand-operator-src", type: "String" },
      brandOperatorStyle: { attribute: "brand-operator-style", type: "String" },
      hasNavigation: { attribute: "has-navigation", type: "Boolean" },
      hasSlotAfterNavigation: { attribute: "has-slot-after-navigation", type: "Boolean" },
      navigationId: { attribute: "navigation-id", type: "String" },
      navigationAriaLabel: { attribute: "navigation-aria-label", type: "String" },
      navigationItems: { attribute: "navigation-items", type: "Object" },
      hasHeaderTag: { attribute: "has-header-tag", type: "Boolean" },
      fluid: { attribute: "fluid", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-header", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrHeader from "$lib/dsfr/DsfrHeader.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host, false);
  const { ...props } = $props();
</script>

<DsfrHeader
  {...props}
  rootElement={host}
  ontoolLinkClick={(link) =>
    host?.dispatchEvent(
      new CustomEvent("toolLinkClick", { detail: link, bubbles: true, composed: true }),
    )}
>
  <slot name="beforenavbarbuttons" slot="beforenavbarbuttons" />
  <slot name="headerbadge" slot="headerbadge" />
  <slot name="beforetoolslinks" slot="beforetoolslinks" />
  <slot name="toolLinks" slot="toolLinks" />
  <slot name="translate" slot="translate" />
  <slot name="searchbar" slot="searchbar" />
  <slot name="modalToolLinks" slot="modalToolLinks" />
  <slot name="aftermodaltoollinks" slot="aftermodaltoollinks" />
  <slot name="navigation" slot="navigation" />
</DsfrHeader>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
  @include set-dsfr-sizing("header") {
    *,
    *::after,
    *::before {
      box-sizing: border-box;
    }
  }
</style>
