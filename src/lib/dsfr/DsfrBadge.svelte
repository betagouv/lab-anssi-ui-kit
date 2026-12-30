<script lang="ts">
  import type { Snippet } from "svelte";
  import type { Accent, BadgeSize, BadgeType, Status } from "$lib/types";
  import { setIconClass } from "$lib/utilitaires";

  export interface DsfrBadgeProps {
    children?: Snippet;
    label?: string;
    accent?: Accent;
    ellipsis?: boolean;
    hasIcon?: boolean;
    hasNoIcon?: boolean;
    icon?: string;
    size?: BadgeSize;
    status?: Status;
    type?: BadgeType;
  }

  let {
    children,
    accent,
    ellipsis = false,
    hasIcon = false,
    hasNoIcon = false,
    icon,
    label,
    size = "md",
    status,
    type,
  }: DsfrBadgeProps = $props();

  let accentClass = $derived.by(() => {
    return type === "accent" && accent && `fr-badge--${accent}`;
  });
  let iconClass = $derived.by(() => {
    if (type === "status" && hasNoIcon) return "fr-badge--no-icon";

    return type !== "status" && hasIcon && icon && `fr-badge--icon-left ${setIconClass(icon)}`;
  });
  let statusClass = $derived.by(() => {
    return type === "status" && status && `fr-badge--${status}`;
  });
</script>

{#snippet labelBadge()}
  {#if children}
    {@render children()}
  {:else}
    {label}
  {/if}
{/snippet}

<p class={["fr-badge", `fr-badge--${size}`, accentClass, iconClass, statusClass]}>
  {#if ellipsis}
    <span class="fr-ellipsis">
      {@render labelBadge()}
    </span>
  {:else}
    {@render labelBadge()}
  {/if}
</p>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/display/module/ellipsis";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/badge/badge.main.css";
  @include set-dsfr-sizing("badge");
</style>
