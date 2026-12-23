<svelte:options
  customElement={{
    props: {
      label: { attribute: "label", type: "String" },
      type: { attribute: "type", type: "String" },
      size: { attribute: "size", type: "String" },
      href: { attribute: "href", type: "String" },
      blank: { attribute: "blank", type: "Boolean" },
      title: { attribute: "title", type: "String" },
      pressed: { attribute: "pressed", type: "Boolean" },
      disabled: { attribute: "disabled", type: "Boolean" },
      hasIcon: { attribute: "has-icon", type: "Boolean" },
      icon: { attribute: "icon", type: "String" },
      accent: { attribute: "accent", type: "String" },
      id: { attribute: "id", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-tag", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import type { Accent, BadgeSize, TagType } from "$lib/types";
  import {
    avecEnregistrementIdempotent,
    withIconsStyleSheet,
    setIconClass,
    setThemeable,
  } from "$lib/utilitaires";
  setThemeable($host());

  type Markup = "a" | "button" | "p" | undefined;
  export interface DsfrTagProps {
    /** Libellé du tag */
    label?: string;
    /** Type du tag<br>Valeurs :<br>- Défaut : tag non cliquable pour donner une information sur un contenu<br>- Cliquable : Le tag cliquable donne accès à une page avec des contenus associés à ce tag<br>- Sélectionnable : Le tag sélectionnable permet d’activer/désactiver un filtre<br>- Supprimable : Le tag supprimable permet de désactiver un filtre */
    type?: TagType;
    /** Taille du tag */
    size?: BadgeSize;
    /** Lien de redirection du tag cliquable */
    href?: string;
    /** Ouvre le lien dans un nouvel onglet */
    blank?: boolean;
    /** Attribut title de l\'actionneur. Si blank = true, il est obligatoire et doit reprendre le titre suivi de la mention "- nouvelle fenêtre" */
    title?: string;
    /** Le tag est sélectionné */
    pressed?: boolean;
    /** Le tag est désactivé */
    disabled?: boolean;
    /** Le tag a une icône */
    hasIcon?: boolean;
    /** Nom de l'icône dans le tag */
    icon?: string;
    /** Couleur du tag cliquable */
    accent?: Accent;
    /** Attribut id du tag */
    id?: string;
    /** Callback appelé lors du clic */
    onclick?: (event: MouseEvent) => void;
    /** Callback appelé lors de l’appui sur une touche */
    onkeydown?: (event: KeyboardEvent) => void;
    /** Callback appelé lorsque le tag est sélectionné */
    onselected?: (id: string) => void;
    /** Callback appelé lorsque le tag est désélectionné */
    onunselected?: (id: string) => void;
  }

  let {
    label,
    type = "default",
    size = "md",
    href,
    blank,
    title: _title,
    pressed = $bindable(),
    disabled,
    hasIcon,
    icon,
    accent,
    id,
    onclick,
    onkeydown,
    onselected,
    onunselected,
  }: DsfrTagProps = $props();

  const markup: Markup = $derived.by(() => {
    switch (type) {
      case "clickable":
        return "a";
      case "pressable":
      case "dismissible":
        return "button";
      default:
        return "p";
    }
  });

  const accentClass = $derived.by(() => {
    return type === "clickable" && accent && `fr-tag--${accent}`;
  });
  const dissmissClass = $derived.by(() => type === "dismissible" && "fr-tag--dismiss");
  const iconClass = $derived.by(() => {
    return hasIcon && icon && `fr-tag--icon-left ${setIconClass(icon)}`;
  });
  const sizeClass = $derived(`fr-tag--${size}`);

  const onpressed = (event: MouseEvent) => {
    const button = event.currentTarget as HTMLButtonElement;
    const isPressed = button.ariaPressed === "true";
    pressed = !isPressed;
    button.ariaPressed = pressed.toString();
    if (isPressed) {
      onunselected?.(button.id);
      $host()?.dispatchEvent(new CustomEvent("unselected", { detail: button.id, bubbles: true }));
    } else {
      onselected?.(button.id);
      $host()?.dispatchEvent(new CustomEvent("selected", { detail: button.id, bubbles: true }));
    }
    onclick?.(event);
  };
</script>

<svelte:element
  this={markup}
  class={["fr-tag", accentClass, dissmissClass, iconClass, sizeClass]}
  href={markup === "a" && !disabled ? href : undefined}
  aria-disabled={markup === "a" && disabled ? "true" : undefined}
  role={markup === "a" && disabled ? "link" : undefined}
  type={markup === "button" ? "button" : undefined}
  disabled={(type === "pressable" || type === "dismissible") && disabled}
  aria-pressed={type === "pressable" ? (pressed ? "true" : "false") : undefined}
  aria-label={type === "dismissible" && label ? `Retirer ${label}` : undefined}
  onclick={type === "pressable" ? onpressed : onclick}
  {onkeydown}
  target={type === "clickable" && blank ? "_blank" : undefined}
  rel={type === "clickable" && blank ? "noopener external" : undefined}
  {id}
>
  <slot>
    {label}
  </slot>
</svelte:element>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/link";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/button";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/cursor";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/disabled";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/tap-highlight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/icon/module";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/tag/tag.main.css";

  @include set-shadow-host("inline-flex");
  @include set-dsfr-sizing("tag");
</style>
