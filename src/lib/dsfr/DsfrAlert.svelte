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
  import type { Snippet } from "svelte";
  import SnippetContent from "./DsfrCardContent.svelte";
  import type { Size } from "$lib/types";
  import {
    avecEnregistrementIdempotent,
    withIconsStyleSheet,
    setIconClass,
    setThemeable,
  } from "$lib/utilitaires";

  setThemeable($host());

  type AlertSize = Extract<Size, "sm" | "md">;
  export interface DsfrAlertProps {
    buttonCloseLabel?: string;
    hasTitle?: boolean | string;
    title?: string;
    hasDescription?: boolean | string;
    text?: string;
    type?: "default" | "success" | "error" | "info" | "warning";
    size?: AlertSize;
    id?: string;
    dismissible?: boolean;
    icon?: string;
    titleTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
    /** Contenu personnalisé pour le slot description. */
    descriptionSnippet?: Snippet;
  }

  let {
    hasTitle = true,
    hasDescription = true,
    title,
    text,
    type = "default",
    size = "md",
    id,
    icon,
    dismissible = false,
    buttonCloseLabel,
    titleTag = "h3",
    descriptionSnippet,
  }: DsfrAlertProps = $props();

  let displayAlert = $state(true);
  let iconClass = $derived(icon && setIconClass(icon));
  let showTitle = $derived(size === "md" || (hasTitle !== "false" && hasTitle !== false));
  let showDescription = $derived(
    size === "sm" || (hasDescription !== "false" && hasDescription !== false),
  );
</script>

{#if displayAlert}
  <div
    {id}
    class={["fr-alert", `fr-alert--${type}`, `fr-alert--${size}`, iconClass]}
    role={type !== "default" ? "alert" : undefined}
  >
    {#if showTitle}
      <slot name="title">
        {#if title}
          <svelte:element this={titleTag} class="fr-alert__title">{title}</svelte:element>
        {/if}
      </slot>
    {/if}
    {#if showDescription}
      {#if descriptionSnippet}
        <SnippetContent content={descriptionSnippet} />
      {:else}
        <slot name="description">
          <p>{text}</p>
        </slot>
      {/if}
    {/if}
    {#if dismissible}
      <button
        title={buttonCloseLabel}
        type="button"
        class="fr-btn--close fr-btn"
        onclick={() => (displayAlert = false)}
      >
        {buttonCloseLabel}
      </button>
    {/if}
  </div>
{/if}

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @use "@gouvfr/dsfr/src/module/color";
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/link";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/button";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/cursor";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/disabled";
  @import "@gouvfr/dsfr/src/dsfr/core/style/icon/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/heading";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/scheme";
  @include _core-scheme();
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/alert/alert.main.css";
  @import "@gouvfr/dsfr/dist/component/button/button.main.css";

  @include set-shadow-host();
  @include set-dsfr-sizing("alert") {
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
  }
</style>
