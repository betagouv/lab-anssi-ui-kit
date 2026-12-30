<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      title: { attribute: "title", type: "String" },
      icon: { attribute: "icon", type: "String" },
      size: { attribute: "size", type: "String" },
      top: { attribute: "top", type: "Boolean" },
      concealingBackdrop: { attribute: "concealing-backdrop", type: "Boolean" },
      opened: { attribute: "opened", type: "Boolean" },
      footer: { attribute: "has-footer", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-modal", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrModal from "$lib/dsfr/DsfrModal.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrModal
  {...props}
  onopen={() => $host()?.dispatchEvent(new CustomEvent("open", { bubbles: true }))}
  onclose={() => $host()?.dispatchEvent(new CustomEvent("close", { bubbles: true }))}
>
  <slot />
  <slot name="footer" slot="footer" />
</DsfrModal>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();

  :global(::slotted([slot="footer"]:where(dsfr-buttons-group, .fr-btns-group))) {
    margin-bottom: -1rem;
    width: calc(100% + 1rem);
  }
</style>
