<svelte:options
  customElement={{
    props: {
      label: { attribute: "label", type: "String" },
      kind: { attribute: "kind", type: "String" },
      size: { attribute: "size", type: "String" },
      id: { attribute: "id", type: "String" },
      title: { attribute: "title", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      icon: { attribute: "icon", type: "String" },
      iconPlace: { attribute: "icon-place", type: "String" },
      markup: { attribute: "markup", type: "String" },
      type: { attribute: "type", type: "String" },
      href: { attribute: "href", type: "String" },
      target: { attribute: "target", type: "String" },
      centered: { attribute: "centered", type: "Boolean" },
      expandable: { attribute: "expandable", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-button", (CustomElementClass) => {
      return class extends CustomElementClass {
        static formAssociated = true;

        constructor() {
          super();
          this.internals = this.attachInternals();
        }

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
  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";
  import { avecEnregistrementIdempotent, getIconsStyleSheet, setThemeable } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);

  const { label, ...props } = $props();
</script>

<DsfrButton {...props} {label} internals={host.internals}>
  <slot>{label}</slot>
</DsfrButton>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host("inline-flex", $tag: "dsfr-button") {
    &:has(.fr-btn--centered) {
      --component-width: 100%;
      justify-content: center;
    }
  }
</style>
