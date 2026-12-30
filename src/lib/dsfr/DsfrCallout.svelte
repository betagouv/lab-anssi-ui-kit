<script lang="ts">
  import type { Accent } from "$lib/types";
  import { setIconClass } from "$lib/utilitaires";

  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";

  export type TitleMarkup = "h2" | "h3" | "h4" | "h5" | "h6" | "p";
  export interface DsfrCalloutProps {
    /** Ajoute un titre dans la mise en avant */
    hasTitle?: boolean;
    /** Titre de la mise en avant */
    title?: string;
    /** Contenu texte de la mise en avant */
    text: string;
    /** Attribut id de la mise en avant */
    id?: string;
    /** Affiche une icône */
    hasIcon?: boolean;
    /** Nom de l'icône */
    icon?: string;
    /** Niveau d'entête du titre */
    titleMarkup?: TitleMarkup;
    /** Affiche un bouton */
    hasButton?: boolean;
    /** Libellé du bouton */
    buttonLabel?: string;
    /** Couleur d'accentuation */
    accent?: Accent;
  }

  let {
    hasTitle = true,
    title,
    text,
    id,
    hasIcon = false,
    icon,
    titleMarkup = "h3",
    hasButton = false,
    buttonLabel,
    accent,
  }: DsfrCalloutProps = $props();

  const accentClass = $derived(accent && `fr-callout--${accent}`);
  const iconClass = $derived(hasIcon && icon && setIconClass(icon));
</script>

<div {id} class={["fr-callout", accentClass, iconClass]}>
  {#if hasTitle}
    <slot name="title">
      {#if title}
        <svelte:element this={titleMarkup} class="fr-callout__title">{title}</svelte:element>
      {/if}
    </slot>
  {/if}
  <slot name="description">
    <p class="fr-callout__text">{text}</p>
  </slot>
  {#if hasButton}
    <div class="fr-callout__btn">
      <slot name="button">
        {#if buttonLabel}
          <DsfrButton label={buttonLabel} />
        {/if}
      </slot>
    </div>
  {/if}
</div>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @use "@gouvfr/dsfr/src/module/color";
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/heading";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/icon/module";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/callout/callout.main.min.css";

  @include set-dsfr-sizing("callout") {
    &__btn {
      @include margin-top(4v);
    }
  }
</style>
