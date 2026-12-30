<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      hideLabel: { attribute: "hide-label", type: "Boolean" },
      hint: { attribute: "hint", type: "String" },
      placeholder: { attribute: "placeholder", type: "String" },
      multiple: { attribute: "multiple", type: "Boolean" },
      searchable: { attribute: "searchable", type: "Boolean" },
      selectAllButton: { attribute: "select-all-button", type: "Boolean" },
      optionGroups: { attribute: "option-groups", type: "Object" },
      value: { attribute: "value", type: "String", reflect: true },
      values: { attribute: "values", type: "Object", reflect: true },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
      infoMessage: { attribute: "info-message", type: "String" },
      name: { attribute: "name", type: "String", reflect: true },
      form: { attribute: "form", type: "String", reflect: true },
      required: { attribute: "required", type: "Boolean" },
      labelSize: { attribute: "label-size", type: "String" },
      labelWeight: { attribute: "label-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-combobox", (customElementConstructor) => {
      return class extends customElementConstructor {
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
  import DsfrCombobox from "$lib/dsfr/DsfrCombobox.svelte";
  import { avecEnregistrementIdempotent, getIconsStyleSheet, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrCombobox
  {...props}
  internals={$host().internals}
  onvaluechanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valuechanged", { detail, bubbles: true }))}
  onvalueschanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valueschanged", { detail, bubbles: true }))}
>
  <slot name="messages-group" slot="messages-group" />
  <slot name="options" slot="options" />
  <slot name="search" slot="search" />
</DsfrCombobox>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
</style>
