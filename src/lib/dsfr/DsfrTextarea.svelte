<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      hideLabel: { attribute: "hide-label", type: "Boolean" },
      hint: { attribute: "hint", type: "String" },
      value: { attribute: "value", type: "String", reflect: true },
      placeholder: { attribute: "placeholder", type: "String" },
      name: { attribute: "name", type: "String", reflect: true },
      autocomplete: { attribute: "autocomplete", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean", reflect: true },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
      infoMessage: { attribute: "info-message", type: "String" },
      rows: { attribute: "rows", type: "String" },
      form: { attribute: "form", type: "String", reflect: true },
      maxlength: { attribute: "maxlength", type: "Number" },
      minlength: { attribute: "minlength", type: "Number" },
      readonly: { attribute: "readonly", type: "Boolean" },
      required: { attribute: "required", type: "Boolean" },
      labelSize: { attribute: "label-size", type: "String" },
      labelWeight: { attribute: "label-weight", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-textarea", (customElementConstructor) => {
      return class extends customElementConstructor {
        static formAssociated = true;

        constructor() {
          super();
          this.internals = this.attachInternals();
        }
      };
    }),
  }}
/>

<script lang="ts">
  import type { HTMLTextareaAttributes } from "svelte/elements";
  import type { TextSize, TextWeight } from "$lib/types";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";
  import { createFormValidation } from "$lib/utilitaires/createFormValidation.svelte";

  import DsfrLabel from "$lib/dsfr/DsfrLabel.svelte";
  import DsfrMessagesGroup from "./DsfrMessagesGroup.svelte";

  export interface DsfrTextareaProps {
    /** Attribut id du champs de saisie */
    id: string;
    /** Libellé du champs de saisie */
    label?: string;
    /** Permet de masquer le label */
    hideLabel?: boolean;
    /** Texte additionnel sous le libellé du champs de saisie */
    hint?: string;
    /** Valeur initiale du champs de saisie */
    value?: string;
    /** Texte avant saisie dans le champs de saisie */
    placeholder?: string;
    /** Attribut name du champs de saisie */
    name?: string;
    /** Attribut autocomplete du champs de saisie, voir la liste des valeurs possibles sur MDN */
    autocomplete?: HTMLTextareaAttributes["autocomplete"];
    /** Désactive le champs de saisie */
    disabled?: boolean;
    /** Statut du message */
    status?: "default" | "valid" | "error" | "info";
    /** Texte du message d'erreur */
    errorMessage?: string;
    /** Texte du message de succès */
    validMessage?: string;
    /** Nombre de lignes */
    rows?: number;
    /** Texte du message d'information */
    infoMessage?: string;
    /** Attribut form du composant */
    form?: string;
    /** Longueur maximale du champs de saisie _(valable uniquement pour les champs de type "text", "search", "url", "tel", "email", "password")_ */
    maxlength?: number;
    /** Longueur minimale du champs de saisie _(valable uniquement pour les champs de type "text", "search", "url", "tel", "email", "password")_ */
    minlength?: number;
    /** Rend le champs de saisie en lecture seule */
    readonly?: boolean;
    /** Rend le champs de saisie obligatoire */
    required?: boolean;
    /** `ElementInternals` interface pour l'association du composant aux formulaires */
    internals?: ElementInternals;
    /** Callback appelé lors du changement de valeur du champ de saisie */
    onvaluechanged?: (value: string) => void;
    /** Applique une classe utilitaire de taille de texte DSFR (fr-text--xs à fr-text--xl, fr-text--lead) sur le label */
    labelSize?: TextSize;
    /** Applique une classe utilitaire de graisse DSFR (fr-text--light à fr-text--heavy) sur le label */
    labelWeight?: TextWeight;
  }

  let {
    id,
    label,
    hideLabel = false,
    hint,
    value = $bindable(),
    placeholder,
    name,
    autocomplete,
    disabled,
    status = "default",
    errorMessage,
    validMessage,
    infoMessage,
    rows,
    form,
    maxlength,
    minlength,
    readonly,
    required,
    internals,
    onvaluechanged,
    labelSize,
    labelWeight,
  }: DsfrTextareaProps = $props();

  let hostElement: HTMLElement = $host();
  setThemeable(hostElement);

  let formControlElement: HTMLTextAreaElement;

  // Création de l'état de validation partagé
  const formValidation = createFormValidation();

  // Détermine si l'utilisateur a pris la main sur le status
  const isUserControlled = $derived(status !== "default");

  // Status et message calculés à afficher
  const computedStatus = $derived(isUserControlled ? status : formValidation.localStatus);
  const computedErrorMessage = $derived(
    isUserControlled ? errorMessage : formValidation.localErrorMessage,
  );

  /**
   * Gère l'événement input du textarea.
   * Met à jour la valeur du composant et déclenche l'événement 'valuechanged'.
   *
   * @param {Event} event - L'événement input déclenché
   */
  function handleInput(event: Event) {
    const target = event.target as HTMLTextAreaElement;
    value = target.value;

    onvaluechanged?.(target.value);
    hostElement?.dispatchEvent(
      new CustomEvent("valuechanged", { detail: target.value, bubbles: true }),
    );
  }

  /**
   * Définit un message de validité personnalisé pour le textarea.
   * Met à jour le message de validité personnalisé et déclenche la vérification de validité.
   *
   * @param {string} message - Le message de validité personnalisé à définir
   */
  export function setCustomValidity(message: string) {
    formValidation.setCustomValidity(message);
  }

  // Configure la validation avec les références nécessaires
  $effect(() => {
    formValidation.setup(internals, formControlElement, hostElement, () => {
      value = "";
    });
  });

  // Synchronise la valeur du formulaire et met à jour la validité
  $effect(() => {
    formValidation.syncFormValue(value, isUserControlled);
  });

  // Quand l'utilisateur prend la main sur le status, on efface les erreurs de validation natives
  $effect(() => {
    if (isUserControlled) {
      internals?.setValidity({});
    }
  });

  // Attache les event listeners pour la validation
  $effect(() => {
    return formValidation.attachListeners();
  });

  const statusClass = $derived(
    computedStatus !== "info" &&
      computedStatus !== "default" &&
      `fr-input-group--${computedStatus}`,
  );
  const isLabelEmpty = $derived(label === "");
</script>

<div
  class={["fr-input-group", statusClass, { "fr-input-group--disabled": disabled }]}
  id={`input-group-${id}`}
>
  <DsfrLabel
    for={id}
    {label}
    {hint}
    context="field"
    {status}
    {disabled}
    hidden={hideLabel || isLabelEmpty}
    {labelSize}
    {labelWeight}
  />
  <textarea
    bind:this={formControlElement}
    {id}
    class="fr-input"
    {name}
    bind:value
    {placeholder}
    {autocomplete}
    {disabled}
    aria-describedby={computedStatus !== "default" ? `${id}-messages` : undefined}
    {rows}
    {form}
    {maxlength}
    {minlength}
    {readonly}
    {required}
    oninput={handleInput}
    onblur={formValidation.handleBlur}
    oninvalid={formValidation.handleInvalid}></textarea>

  <slot name="messages-group">
    {#if computedStatus !== "default"}
      <DsfrMessagesGroup
        {id}
        status={computedStatus}
        errorMessage={isUserControlled ? errorMessage : computedErrorMessage}
        {validMessage}
        {infoMessage}
      />
    {/if}
  </slot>
</div>

<style lang="scss">
  // DSFR Core styles
  @use "src/lib/styles/mixins-dsfr.scss" as *;
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/input";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/hover";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/cursor";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/disabled";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/tap-highlight";
  // DSFR Component styles
  @import "@gouvfr/dsfr/dist/component/form/form.main.css";
  @import "@gouvfr/dsfr/dist/component/input/input.main.css";

  @include set-shadow-host();
  @include set-dsfr-sizing("input-group");
</style>
