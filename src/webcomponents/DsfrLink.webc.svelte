<svelte:options
  customElement={{
    props: {
      label: { attribute: "label", type: "String" },
      size: { attribute: "size", type: "String" },
      id: { attribute: "id", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean" },
      blank: { attribute: "blank", type: "Boolean" },
      title: { attribute: "title", type: "String" },
      href: { attribute: "href", type: "String" },
      download: { attribute: "download", type: "String" },
      detail: { attribute: "detail", type: "String" },
      hreflang: { attribute: "hreflang", type: "String" },
      assess: { attribute: "assess", type: "Boolean" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      icon: { attribute: "icon", type: "String" },
      iconPlace: { attribute: "icon-place", type: "String" },
      neutral: { attribute: "neutral", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-link", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrLink from "$lib/dsfr/DsfrLink.svelte";
  import {
    avecEnregistrementIdempotent,
    withIconsStyleSheet,
    setThemeable,
  } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrLink {...props}>
  <slot />
</DsfrLink>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host("inline", false, $tag: "dsfr-link");
</style>
