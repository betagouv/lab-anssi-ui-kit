<svelte:options
  customElement={{
    props: {
      pages: { attribute: "pages", type: "Array" },
      hasFirstAndLast: { attribute: "has-first-and-last", type: "Boolean" },
      first: { attribute: "first", type: "Object" },
      last: { attribute: "last", type: "Object" },
      firstAndLastDisplayedLg: { attribute: "first-and-last-displayed-lg", type: "Boolean" },
      hasPrevAndNext: { attribute: "has-prev-and-next", type: "Boolean" },
      prev: { attribute: "prev", type: "Object" },
      next: { attribute: "next", type: "Object" },
      prevAndNextDisplayedLg: { attribute: "prev-and-next-displayed-lg", type: "Boolean" },
      prevAndNextHasLgLabel: { attribute: "prev-and-next-has-lg-label", type: "Boolean" },
      currentPageIndex: { attribute: "current-page-index", type: "Number" },
    },
    extend: avecEnregistrementIdempotent("dsfr-pagination"),
  }}
/>

<script lang="ts">
  import DsfrPagination from "$lib/dsfr/DsfrPagination.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  const { ...props } = $props();
</script>

<DsfrPagination {...props}>
  <slot />
</DsfrPagination>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host($tag: "dsfr-pagination");
</style>
