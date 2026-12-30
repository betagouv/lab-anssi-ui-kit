<script lang="ts">
  import type { Size } from "$lib/types";
  import { setIconClass } from "$lib/utilitaires";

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
      <slot name="description">
        <p>{text}</p>
      </slot>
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

  @include set-dsfr-sizing("alert");
</style>
