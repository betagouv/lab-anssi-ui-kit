<svelte:options
  customElement={{
    props: {
      title: { attribute: "title", type: "String" },
      size: { attribute: "size", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-logo"),
  }}
/>

<script lang="ts">
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";
  import type { Size } from "$lib/types";

  type LogoSize = Extract<Size, "sm" | "md" | "lg">;
  export interface DsfrLogoProps {
    /** Titre du logo (nom de l'entité) */
    title: string;
    /** Taille du logo */
    size?: LogoSize;
  }

  let { title = "République<br>Française", size = "md" }: DsfrLogoProps = $props();
</script>

<p class={["fr-logo", `fr-logo--${size}`]}>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html title}
</p>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/logo/logo.main.css";

  @include set-shadow-host("inline-block");
  @include set-dsfr-sizing("logo");
</style>
