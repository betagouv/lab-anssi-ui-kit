<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      options: { attribute: "options", type: "Array" },
      hint: { attribute: "hint", type: "String" },
      placeholder: { attribute: "placeholder", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean" },
      values: { attribute: "values", type: "Array" },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-multi-select"),
  }}
/>

<script lang="ts">
  import MultiSelect from "$lib/composants/MultiSelect.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<MultiSelect
  {...props}
  onvaluechanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valuechanged", { detail, bubbles: true }))}
  onvalueschanged={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("valueschanged", { detail, bubbles: true }))}
>
  <slot name="messages-group" slot="messages-group" />
</MultiSelect>
