<svelte:options
  customElement={{
    props: {
      hasTitle: { attribute: "has-title", type: "Boolean" },
      title: { attribute: "title", type: "String" },
      text: { attribute: "text", type: "String" },
      id: { attribute: "id", type: "String" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      icon: { attribute: "icon", type: "String" },
      titleMarkup: { attribute: "title-markup", type: "String" },
      hasButton: { attribute: "has-button", type: "Boolean" },
      buttonLabel: { attribute: "button-label", type: "String" },
      accent: { attribute: "accent", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-callout", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrCallout from "$lib/dsfr/DsfrCallout.svelte";
  import {
    avecEnregistrementIdempotent,
    setThemeable,
    withIconsStyleSheet,
  } from "$lib/utilitaires";

  setThemeable($host());
  const { hasTitle, ...rest } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrCallout {...rest} hasTitle={hasTitle ?? true}>
  <slot />
  <slot name="button" slot="button" />
</DsfrCallout>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @use "@gouvfr/dsfr/src/module/color";
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/heading";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";

  @include set-shadow-host();

  :global(::slotted([slot="title"])) {
    @include title-style(h4);
    @include margin(var(--title-spacing));
    @include color.text(
      title grey,
      (
        legacy: false,
      )
    );
  }

  :global(::slotted([slot="description"])) {
    @include text-style(lg, true);
  }
</style>
