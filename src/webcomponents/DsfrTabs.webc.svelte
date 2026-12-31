<svelte:options
  customElement={{
    props: {
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      tabs: { attribute: "tabs", type: "Array" },
      ariaLabel: { attribute: "aria-label", type: "String" },
      activeTabIndex: { attribute: "active-tab-index", type: "Number", reflect: true },
    },
    extend: avecEnregistrementIdempotent("dsfr-tabs", (CustomElementClass) => {
      return class extends CustomElementClass {
        connectedCallback() {
          super.connectedCallback();

          const iconsStyleSheet = getIconsStyleSheet();
          const shadow = this.shadowRoot;

          if (shadow && !shadow.adoptedStyleSheets.includes(iconsStyleSheet)) {
            shadow.adoptedStyleSheets = [iconsStyleSheet, ...shadow.adoptedStyleSheets];
          }
        }
      };
    }),
  }}
/>

<script lang="ts">
  import DsfrTabs from "$lib/dsfr/DsfrTabs.svelte";
  import { avecEnregistrementIdempotent, getIconsStyleSheet, setThemeable } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);
  const { ...props } = $props();
</script>

<DsfrTabs
  {...props}
  isWebComponent={true}
  ontabchanged={(detail) =>
    host.dispatchEvent(new CustomEvent("tabchanged", { detail, bubbles: true }))}
/>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
  @include set-dsfr-sizing("tabs");
</style>
