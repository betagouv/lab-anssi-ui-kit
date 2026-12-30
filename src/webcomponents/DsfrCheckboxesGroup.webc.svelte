<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      legend: { attribute: "legend", type: "String" },
      checkboxes: { attribute: "checkboxes", type: "Object" },
      hint: { attribute: "hint", type: "String" },
      size: { attribute: "size", type: "String" },
      inline: { attribute: "inline", type: "Boolean" },
      name: { attribute: "name", type: "String", reflect: true },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
      values: { attribute: "values", type: "Object", reflect: true },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
      form: { attribute: "form", type: "String", reflect: true },
      required: { attribute: "required", type: "Boolean" },
      legendSize: { attribute: "legend-size", type: "String" },
      legendWeight: { attribute: "legend-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-checkboxes-group", (customElementConstructor) => {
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
  import DsfrCheckboxesGroup from "$lib/dsfr/DsfrCheckboxesGroup.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrCheckboxesGroup
  {...props}
  internals={$host().internals}
  onvalueschanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valueschanged", { detail, bubbles: true }))}
>
  <slot name="messages-group" slot="messages-group" />
</DsfrCheckboxesGroup>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
</style>
