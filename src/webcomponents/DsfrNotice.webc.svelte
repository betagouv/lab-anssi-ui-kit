<svelte:options
  customElement={{
    props: {
      title: { attribute: "title", type: "String" },
      hasDescription: { attribute: "has-description", type: "Boolean" },
      desc: { attribute: "desc", type: "String" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      icon: { attribute: "icon", type: "String" },
      type: { attribute: "type", type: "String" },
      markup: { attribute: "markup", type: "String" },
      notice: { attribute: "notice", type: "Boolean" },
      dismissible: { attribute: "dismissible", type: "Boolean" },
      hasLink: { attribute: "has-link", type: "Boolean" },
      linkLabel: { attribute: "link-label", type: "String" },
      linkTitle: { attribute: "link-title", type: "String" },
      linkHref: { attribute: "link-href", type: "String" },
      blank: { attribute: "blank", type: "Boolean" },
      buttonLabel: { attribute: "button-label", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-notice", (CustomElementClass) => {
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
  import DsfrNotice from "$lib/dsfr/DsfrNotice.svelte";
  import { avecEnregistrementIdempotent, getIconsStyleSheet, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrNotice {...props}>
  <slot />
</DsfrNotice>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
