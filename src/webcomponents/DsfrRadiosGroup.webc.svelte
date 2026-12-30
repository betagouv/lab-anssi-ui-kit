<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String", reflect: true },
      legend: { attribute: "legend", type: "String" },
      radios: { attribute: "radios", type: "Object" },
      hint: { attribute: "hint", type: "String" },
      size: { attribute: "size", type: "String" },
      inline: { attribute: "inline", type: "Boolean" },
      name: { attribute: "name", type: "String", reflect: true },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
      value: { attribute: "value", type: "String", reflect: true },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
      form: { attribute: "form", type: "String", reflect: true },
      required: { attribute: "required", type: "Boolean" },
      legendSize: { attribute: "legend-size", type: "String" },
      legendWeight: { attribute: "legend-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-radios-group", (customElementConstructor) => {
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
  import DsfrRadiosGroup from "$lib/dsfr/DsfrRadiosGroup.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrRadiosGroup
  {...props}
  internals={$host().internals}
  onvaluechanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valuechanged", { detail, bubbles: true }))}
>
  <slot name="messages-group" slot="messages-group" />
</DsfrRadiosGroup>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
</style>
