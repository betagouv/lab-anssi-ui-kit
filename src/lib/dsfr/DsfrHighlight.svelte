<svelte:options
  customElement={{
    props: {
      text: { attribute: "text", type: "String" },
      id: { attribute: "id", type: "String" },
      size: { attribute: "size", type: "String" },
      accent: { attribute: "accent", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-highlight"),
  }}
/>

<script lang="ts">
  import type { Accent, Size } from "$lib/types";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());

  type HighlightSize = Extract<Size, "sm" | "md" | "lg">;
  export interface DsfrHighlightProps {
    /** Contenu texte de la mise en exergue */
    text?: string;
    /** Attribut id de la mise en exergue */
    id?: string;
    /** Taille du texte de la mise en exergue */
    size?: HighlightSize;
    /** Couleur d'accentuation */
    accent?: Accent;
  }

  let { text, id, size = "md", accent }: DsfrHighlightProps = $props();

  const accentClass = $derived(accent && `fr-highlight--${accent}`);
</script>

{#if text || $$slots.text}
  <div {id} class={["fr-highlight", accentClass]}>
    <slot name="title"></slot>
    <slot name="text">
      <p class={`fr-text--${size}`}>{text}</p>
    </slot>
  </div>
{/if}

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/font-weight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/typography";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/highlight/highlight.main.min.css";

  @include set-shadow-host();
  @include set-dsfr-sizing("highlight") {
    :global(::slotted([slot="text"])) {
      @include text-style("md", true, true, null, true);
    }
  }
</style>
