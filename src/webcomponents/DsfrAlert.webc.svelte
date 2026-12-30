<svelte:options
  customElement={{
    props: {
      buttonCloseLabel: { attribute: "button-close-label", type: "String" },
      hasTitle: { attribute: "has-title", type: "String" },
      title: { attribute: "title", type: "String" },
      hasDescription: { attribute: "has-description", type: "String" },
      text: { attribute: "text", type: "String" },
      type: { attribute: "type", type: "String" },
      size: { attribute: "size", type: "String" },
      id: { attribute: "id", type: "String" },
      dismissible: { attribute: "dismissible", type: "Boolean" },
      icon: { attribute: "icon", type: "String" },
      titleTag: { attribute: "title-tag", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-alert", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrAlert from "$lib/dsfr/DsfrAlert.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  setThemeable($host());
  const { hasTitle, hasDescription, ...rest } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrAlert {...rest} hasTitle={hasTitle ?? true} hasDescription={hasDescription ?? true}>
  <slot />
</DsfrAlert>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @use "@gouvfr/dsfr/src/module/color";
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/heading";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";

  @include set-shadow-host();

  :global(::slotted([slot="title"])) {
    @include title-style(h6, true);
    @include color.text(
      title grey,
      (
        legacy: false,
      )
    );
  }

  :global(::slotted([slot="description"])) {
    @include text-style(md, true);
  }
</style>
