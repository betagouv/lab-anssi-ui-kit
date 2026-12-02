<svelte:options
  customElement={{
    props: {
      items: { attribute: "items", type: "Array" },
      ariaLabel: { attribute: "aria-label", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-skiplink"),
  }}
/>

<script lang="ts">
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";
  import DsfrLink from "./DsfrLink.svelte";

  setThemeable($host());

  type Link = {
    label: string;
    href: string;
  };
  export interface DsfrSkipLinkProps {
    /** Liste des liens d'évitements */
    items: Link[];
    /** Texte alternatif pour le menu de navigation */
    ariaLabel?: string;
  }

  let { items = [], ariaLabel = "Accès rapide" }: DsfrSkipLinkProps = $props();
</script>

<div class="fr-skiplinks">
  <nav role="navigation" aria-label={ariaLabel} class="fr-container">
    <ul class="fr-skiplinks__list">
      {#each items as { label, href } (href)}
        <li>
          <DsfrLink {href} {label} />
        </li>
      {/each}
    </ul>
  </nav>
</div>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/list";
  @import "@gouvfr/dsfr/src/dsfr/core/style/grid/module/container";
  @include grid($grid-settings);
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/skiplink/skiplink.main.min.css";

  @include set-shadow-host();
  @include set-dsfr-sizing("skiplinks");
</style>
