<svelte:options
  customElement={{
    props: {
      title: { attribute: "title", type: "String" },
      hasDescription: { attribute: "has-description", type: "Boolean" },
      description: { attribute: "description", type: "String" },
      hasDetails: { attribute: "has-details", type: "Boolean" },
      details: { attribute: "details", type: "String" },
      markup: { attribute: "markup", type: "String" },
      pictogramName: { attribute: "pictogram-name", type: "String" },
      hasBadge: { attribute: "has-badge", type: "Boolean" },
      hasTag: { attribute: "has-tag", type: "Boolean" },
      enlarge: { attribute: "enlarge", type: "Boolean" },
      actionMarkup: { attribute: "action-markup", type: "String" },
      href: { attribute: "href", type: "String" },
      actionTitle: { attribute: "action-title", type: "String" },
      noLink: { attribute: "no-link", type: "Boolean" },
      disabled: { attribute: "disabled", type: "Boolean" },
      blank: { attribute: "blank", type: "Boolean" },
      download: { attribute: "download", type: "Boolean" },
      lang: { attribute: "lang", type: "String" },
      assess: { attribute: "assess", type: "Boolean" },
      assessBytes: { attribute: "assess-bytes", type: "Boolean" },
      size: { attribute: "size", type: "String" },
      horizontal: { attribute: "horizontal", type: "Boolean" },
      verticalBreakpoint: { attribute: "vertical-breakpoint", type: "String" },
      variations: { attribute: "variations", type: "String" },
      markupLevel: { attribute: "markup-level", type: "Number" },
      noIcon: { attribute: "no-icon", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-tile"),
  }}
/>

<script lang="ts">
  import DsfrTile from "$lib/dsfr/DsfrTile.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrTile {...props}>
  <slot />
</DsfrTile>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
