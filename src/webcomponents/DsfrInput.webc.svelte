<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      hideLabel: { attribute: "hide-label", type: "Boolean" },
      hint: { attribute: "hint", type: "String" },
      type: { attribute: "type", type: "String" },
      value: { attribute: "value", type: "String", reflect: true },
      placeholder: { attribute: "placeholder", type: "String" },
      name: { attribute: "name", type: "String", reflect: true },
      autocomplete: { attribute: "autocomplete", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
      infoMessage: { attribute: "info-message", type: "String" },
      form: { attribute: "form", type: "String", reflect: true },
      max: { attribute: "max", type: "String" },
      maxlength: { attribute: "maxlength", type: "Number" },
      min: { attribute: "min", type: "String" },
      minlength: { attribute: "minlength", type: "Number" },
      pattern: { attribute: "pattern", type: "String" },
      readonly: { attribute: "readonly", type: "Boolean" },
      required: { attribute: "required", type: "Boolean" },
      step: { attribute: "step", type: "Number" },
      icon: { attribute: "icon", type: "String" },
      addon: { attribute: "addon", type: "Boolean" },
      action: { attribute: "action", type: "Boolean" },
      labelSize: { attribute: "label-size", type: "String" },
      labelWeight: { attribute: "label-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-input", (CustomElementClass) => {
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
  import DsfrInput from "$lib/dsfr/DsfrInput.svelte";
  import { avecEnregistrementIdempotent, getIconsStyleSheet, setThemeable } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);

  const { ...props } = $props();
</script>

{#snippet buttonSlot()}
  <slot name="button" />
{/snippet}

{#snippet messagesGroupSlot()}
  <slot name="messages-group" />
{/snippet}

<DsfrInput
  {...props}
  hostElement={host}
  internals={host.internals}
  onvaluechanged={(value) =>
    host.dispatchEvent(new CustomEvent("valuechanged", { detail: value, bubbles: true }))}
  button={buttonSlot}
  messagesGroup={messagesGroupSlot}
/>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
  @include set-dsfr-sizing("input-group");

  .fr-input-wrap--addon {
    :global(::slotted([slot="button"])) {
      border-radius: 0 0.25rem 0 0;
      overflow: hidden;
    }
  }

  .fr-input-wrap--action {
    :global(::slotted([slot="button"])) {
      margin-left: 1rem;
    }
  }
</style>
