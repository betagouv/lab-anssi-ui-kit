<svelte:options
  customElement={{
    props: {
      inputId: { attribute: "input-id", type: "String" },
      inputLabel: { attribute: "input-label", type: "String" },
      buttonLabel: { attribute: "button-label", type: "String" },
      buttonTitle: { attribute: "button-title", type: "String" },
      buttonType: { attribute: "button-type", type: "String" },
      size: { attribute: "size", type: "String" },
      placeholder: { attribute: "placeholder", type: "String" },
      value: { attribute: "value", type: "String", reflect: true },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
      form: { attribute: "form", type: "String", reflect: true },
      maxlength: { attribute: "maxlength", type: "Number" },
      minlength: { attribute: "minlength", type: "Number" },
      name: { attribute: "name", type: "String", reflect: true },
      pattern: { attribute: "pattern", type: "String" },
      readonly: { attribute: "readonly", type: "Boolean" },
      required: { attribute: "required", type: "Boolean" },
      labelSize: { attribute: "label-size", type: "String" },
      labelWeight: { attribute: "label-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-search", (customElementConstructor) => {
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
  import DsfrSearch from "$lib/dsfr/DsfrSearch.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<DsfrSearch
  {...props}
  internals={$host().internals}
  onvaluechanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valuechanged", { detail, bubbles: true }))}
  onsearch={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("search", { detail, bubbles: true }))}
/>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host($tag: "dsfr-search");
</style>
