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
  import DsfrFooter from "$lib/dsfr/DsfrFooter.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host, false);
  const { ...props } = $props();
</script>

<DsfrFooter {...props} rootElement={host}>
  <slot name="description" slot="description" />
</DsfrFooter>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
  @include set-dsfr-sizing("footer") {
    :global(::slotted([slot="description"])) {
      font-size: 0.875rem;
      line-height: 1.5rem;
    }
  }
</style>
