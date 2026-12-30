<svelte:options
  customElement={{
    props: {
      links: { attribute: "links", type: "Array" },
      ariaLabel: { attribute: "aria-label", type: "String" },
      centered: { attribute: "centered", type: "Boolean" },
      routerMode: { attribute: "router-mode", type: "Boolean" },
      activeIndex: { attribute: "active-index", type: "Number" },
    },
    extend: avecEnregistrementIdempotent("dsfr-tabnav"),
  }}
/>

<script lang="ts">
  import DsfrTabnav from "$lib/dsfr/DsfrTabnav.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrTabnav
  {...props}
  onlinkclicked={(detail) =>
    $host()?.dispatchEvent(new CustomEvent("linkclicked", { detail, bubbles: true }))}
>
  <slot />
</DsfrTabnav>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @include set-shadow-host();
</style>
