<svelte:options
  customElement={{
    props: {
      isExpanded: { attribute: "is-expanded", type: "Boolean" },
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      content: { attribute: "content", type: "String" },
      titleMarkupLevel: { attribute: "title-markup-level", type: "Number" },
    },
    extend: avecEnregistrementIdempotent("dsfr-accordion"),
  }}
/>

<script lang="ts">
  import { headingLevels, type HeadingLevel, type HeadingMarkup } from "$lib/types";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  setThemeable($host());
  export interface DsfrAccordionProps {
    /** 'Attribut 'id' du collapse de l'accordéon */
    id?: string;
    /** Libellé du bouton */
    label: string;
    /** Contenu du collapse */
    content?: string;
    /** L'accordéon est-il ouvert au départ */
    isExpanded?: boolean;
    /** Niveau de balise du titre (ex: 2 pour <h2>) */
    titleMarkupLevel?: HeadingLevel;
  }

  const uid = $props.id();

  let {
    isExpanded = false,
    id = uid,
    label,
    content,
    titleMarkupLevel = 3,
  }: DsfrAccordionProps = $props();

  let markup: HeadingMarkup = $derived.by(
    () =>
      (headingLevels.includes(titleMarkupLevel) ? `h${titleMarkupLevel}` : `h2`) as HeadingMarkup,
  );
</script>

<section class="fr-accordion">
  <svelte:element this={markup} class="fr-accordion__title">
    <button
      type="button"
      class="fr-accordion__btn"
      aria-expanded={isExpanded}
      aria-controls={id}
      onclick={() => (isExpanded = !isExpanded)}
    >
      {label}
    </button>
  </svelte:element>
  <div class={["fr-collapse", { "fr-collapse--expanded": isExpanded }]} {id}>
    <slot>{content}</slot>
  </div>
</section>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/button";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/cursor";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/disabled";
  @import "@gouvfr/dsfr/src/dsfr/core/style/motion/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/heading";
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/typography";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/tap-highlight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/collapse/module";
  @import "@gouvfr/dsfr/src/dsfr/core/style/scheme";
  @include _core-scheme;
  // DSFR Component styles
  @import "@gouvfr/dsfr/src/dsfr/component/accordion/main";

  @include set-shadow-host();
  @include set-dsfr-sizing("accordion");
</style>
