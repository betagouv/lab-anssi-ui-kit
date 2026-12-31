<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      hideLabel: { attribute: "hide-label", type: "Boolean" },
      value: { attribute: "value", type: "String", reflect: true },
      groupedOptions: { attribute: "grouped-options", type: "Boolean" },
      options: { attribute: "options", type: "Array" },
      optionGroups: { attribute: "option-groups", type: "Object" },
      hint: { attribute: "hint", type: "String" },
      placeholder: { attribute: "placeholder", type: "String" },
      placeholderDisabled: { attribute: "placeholder-disabled", type: "Boolean" },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
      infoMessage: { attribute: "info-message", type: "String" },
      form: { attribute: "form", type: "String", reflect: true },
      required: { attribute: "required", type: "Boolean" },
      name: { attribute: "name", type: "String", reflect: true },
      labelSize: { attribute: "label-size", type: "String" },
      labelWeight: { attribute: "label-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-select", (customElementConstructor) => {
      return class extends customElementConstructor {
        static formAssociated = true;

        constructor() {
          super();
          this.internals = this.attachInternals();
        }
      };
    }),
  }}
/>

<script lang="ts">
  import DsfrSelect from "$lib/dsfr/DsfrSelect.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);

  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrSelect
  {...props}
  hostElement={host}
  internals={host.internals}
  onvaluechanged={(value) =>
    host.dispatchEvent(new CustomEvent("valuechanged", { detail: value, bubbles: true }))}
>
  <slot />
  <slot name="messages-group" slot="messages-group" />
</DsfrSelect>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host($tag: "dsfr-select");
  @include set-dsfr-sizing("select-group");
</style>
