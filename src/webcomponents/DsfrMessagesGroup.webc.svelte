<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
      infoMessage: { attribute: "info-message", type: "String" },
      warningMessage: { attribute: "warning-message", type: "String" },
      messages: { attribute: "messages", type: "Object" },
      context: { attribute: "context", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-messages-group"),
  }}
/>

<script lang="ts">
  import DsfrMessagesGroup from "$lib/dsfr/DsfrMessagesGroup.svelte";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";

  const { ...props } = $props();
</script>

<DsfrMessagesGroup {...props}>
  <slot />
</DsfrMessagesGroup>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
