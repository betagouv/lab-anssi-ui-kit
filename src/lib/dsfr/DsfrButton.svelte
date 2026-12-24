<script module lang="ts">
  import type { Snippet } from "svelte";
  import type { ButtonSize, IconPlace, Kind } from "$lib/types";

  export interface DsfrButtonProps {
    /** Libellé du bouton */
    label?: string;
    /** Type du bouton */
    kind?: Kind;
    /** Taille du bouton */
    size?: ButtonSize;
    /** Attribut 'id' du bouton */
    id?: string;
    /** Attribut 'title' du bouton */
    title?: string;
    /** Le bouton est désactivé */
    disabled?: boolean;
    /** Le bouton a une icône */
    hasIcon?: boolean;
    /** Nom de l'icône dans le bouton */
    icon?: string;
    /** Emplacement de l'icône<br>Si non défini alors que le paramètre icon est défini, bouton avec icône seule, sans label<br>valeurs :<br>- left : icône à gauche du label<br>- right : icône à droite du label */
    iconPlace?: IconPlace;
    /** Type de balise HTML */
    markup?: "button" | "a" | "input";
    /** Type de bouton */
    type?: "button" | "submit" | "reset";
    /** Lien de destination */
    href?: string;
    /** Cible du lien */
    target?: "_self" | "_blank";
    /** Centre le bouton et lui affecte une largeur de 100% du conteneur */
    centered?: boolean | undefined;
    /** Détermine si le bouton est utilisé comme déclencheur d'un élément extensible */
    expandable?: boolean | undefined;
    /** Classes CSS supplémentaires */
    class?: string;
    /** Type d'icône utilitaire */
    preset?:
      "close" | "tooltip" | "fullscreen" | "display" | "account" | "team" | "briefcase" | "sort";
    /** `ElementInternals` interface pour l'association du composant aux formulaires */
    internals?: ElementInternals;
    /** Contenu enfant du bouton */
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { setIconClass } from "$lib/utilitaires";

  const {
    disabled,
    hasIcon,
    href,
    icon,
    iconPlace = "left",
    id,
    kind = "primary",
    label,
    markup = "button",
    size = "md",
    target = "_self",
    title,
    type = "button",
    centered = false,
    expandable = false,
    class: className = "",
    preset,
    internals,
    children,
    ...restProps
  }: DsfrButtonProps = $props();

  function setButtonType(markup: string) {
    if (markup === "button" || markup === "input") return type;
    return undefined;
  }

  function handleSubmit(event: MouseEvent) {
    if (type === "submit" && internals?.form) {
      event.preventDefault();
      internals.form.requestSubmit();
    }
  }

  const iconClass = $derived(hasIcon && icon && setIconClass(icon));
  const kindClass = $derived(!preset && kind && `fr-btn--${kind}`);
  const sizeClass = $derived(!preset && size && `fr-btn--${size}`);
  const utilityClass = $derived(preset && `fr-btn--${preset}`);
  const isCentered = $derived.by(() => {
    if (hasIcon && iconPlace === "only") return false;

    return centered;
  });
</script>

<svelte:element
  this={markup}
  {id}
  type={setButtonType(markup)}
  href={markup === "a" && !disabled ? href : undefined}
  target={markup === "a" && !disabled ? target : undefined}
  rel={markup === "a" && target === "_blank" ? "noopener external" : undefined}
  onclick={markup === "button" && type === "submit" ? handleSubmit : undefined}
  disabled={markup !== "a" ? disabled : undefined}
  aria-disabled={markup === "a" && disabled ? "true" : undefined}
  role={markup === "a" && disabled ? "link" : undefined}
  {title}
  class={["fr-btn", iconClass, kindClass, utilityClass, sizeClass, className]}
  class:fr-btn--icon-left={hasIcon && iconPlace === "left"}
  class:fr-btn--icon-right={hasIcon && iconPlace === "right"}
  class:fr-btn--centered={isCentered}
  aria-expanded={expandable ? "false" : undefined}
  {...restProps}
>
  {#if children}{@render children()}{:else}{label}{/if}
</svelte:element>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @use "src/module/color";
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/link";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/button";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/input";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/cursor";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/disabled";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/tap-highlight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/icon/module";
  @import "@gouvfr/dsfr/dist/component/button/button.main.css";

  @include set-dsfr-sizing("btn") {
    @include set-border-radius();
    @include set-custom-button-kind();

    width: var(--component-width, fit-content);

    &--tertiary {
      &,
      &-no-outline {
        &[aria-expanded="true"] {
          @include color.background(
            open blue-france,
            (
              legacy: false,
            )
          );
        }
      }
    }

    &--centered {
      --component-width: 100%;
      justify-content: center;
    }
  }
</style>
