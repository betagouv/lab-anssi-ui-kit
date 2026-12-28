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
  import type { Snippet } from "svelte";
  import SnippetContent from "./DsfrCardContent.svelte";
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
    /** Contenu personnalisé pour le slot title. */
    titleSnippet?: Snippet;
    /** Contenu personnalisé pour le slot text. */
    textSnippet?: Snippet;
  }

  let { text, id, size = "md", accent, titleSnippet, textSnippet }: DsfrHighlightProps = $props();

  const accentClass = $derived(accent && `fr-highlight--${accent}`);
</script>

{#if text || textSnippet || $$slots.text}
  <div {id} class={["fr-highlight", accentClass]}>
    {#if titleSnippet}
      <SnippetContent content={titleSnippet} />
    {:else}
      <slot name="title"></slot>
    {/if}
    {#if textSnippet}
      <SnippetContent content={textSnippet} />
    {:else}
      <slot name="text">
        <p class={`fr-text--${size}`}>{text}</p>
      </slot>
    {/if}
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
