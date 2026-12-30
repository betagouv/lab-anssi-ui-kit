<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      name: { attribute: "name", type: "String" },
      label: { attribute: "label", type: "String" },
      value: { attribute: "value", type: "String", reflect: true },
      size: { attribute: "size", type: "String" },
      hint: { attribute: "hint", type: "String" },
      rich: { attribute: "rich", type: "Boolean" },
      hasPictogram: { attribute: "has-pictogram", type: "Boolean" },
      pictogramName: { attribute: "pictogram-name", type: "String" },
      pictogramAccent: { attribute: "pictogram-accent", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean" },
      form: { attribute: "form", type: "String" },
      required: { attribute: "required", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-radio", (customElementConstructor) => {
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
  import DsfrRadio from "$lib/dsfr/DsfrRadio.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<DsfrRadio
  {...props}
  internals={$host().internals}
  onvaluechanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valuechanged", { detail, bubbles: true }))}
/>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
</style>
