<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      options: { attribute: "options", type: "Array" },
      hint: { attribute: "hint", type: "String" },
      placeholder: { attribute: "placeholder", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean" },
      values: { attribute: "values", type: "Array" },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-multi-select"),
  }}
/>

<script lang="ts">
  import { fromAction } from "svelte/attachments";
  import { avecEnregistrementIdempotent } from "$lib/utilitaires";
  import {
    clickOutside,
    pressEscape,
    stopPropagation,
    trapFocus,
  } from "$lib/directives/actions.svelte";

  import DsfrMessagesGroup from "$lib/dsfr/DsfrMessagesGroup.svelte";

  type Option = {
    id: string;
    value: string;
    label: string;
  };
  export interface MultiSelectProps {
    /** Attribut id de la liste déroulante */
    id: string;
    /** Libellé de la liste déroulante */
    label: string;
    /** Options de la liste déroulante */
    options?: Option[];
    /** Texte additionnel sous le label */
    hint?: string;
    /** Texte avant sélection d'une option */
    placeholder?: string;
    /** Désactive la liste déroulante */
    disabled?: boolean;
    /** Valeur des checkboxes */
    values?: string[];
    /** Statut du message */
    status?: "default" | "valid" | "error";
    /** Texte du message d'erreur */
    errorMessage?: string;
    /** Texte du message de succès */
    validMessage?: string;
    /** Callback appelé lors du changement de valeur (déprécié, utiliser onvalueschanged) */
    onvaluechanged?: (values: string[]) => void;
    /** Callback appelé lors du changement des valeurs sélectionnées */
    onvalueschanged?: (values: string[]) => void;
  }
  const {
    id = "",
    label,
    options,
    hint,
    placeholder = "",
    disabled,
    values = [],
    status,
    errorMessage,
    validMessage,
    onvaluechanged,
    onvalueschanged,
  }: MultiSelectProps = $props();

  const statusClass = $derived.by(() => {
    if (status === "valid") return "fr-select-group--valid";
    if (status === "error") return "fr-select-group--error";
    return "";
  });

  const disabledClass = $derived(disabled ? "fr-select-group--disabled" : "");

  let currentValues: string[] = $derived(values);
  function handleChange() {
    // REVIEW deprecate this event in favor of valueschanged
    onvaluechanged?.(currentValues);
    $host()?.dispatchEvent(
      new CustomEvent<string[]>("valuechanged", { detail: currentValues, bubbles: true }),
    );
    onvalueschanged?.(currentValues);
    $host()?.dispatchEvent(
      new CustomEvent<string[]>("valueschanged", { detail: currentValues, bubbles: true }),
    );
  }

  let summary = $state<HTMLElement | undefined>(undefined);
  let open = $state(false);
  function closeDropdown() {
    if (open) {
      open = false;
      summary?.focus();
    }
  }

  const message = $derived.by(() => {
    if (currentValues.length === 0) {
      return placeholder ?? "";
    }
    if (currentValues.length === 1) {
      return `1 option sélectionnée`;
    }
    return `${currentValues.length} options sélectionnées`;
  });

  const idLibelle = $derived(`${id}-label`);
  const idResume = $derived(`${id}-summary`);
  const idMessages = $derived(`${id}-messages`);
  const aUnLibelle = $derived(Boolean(label?.trim() || hint?.trim()));
</script>

<div class={["fr-select-group", statusClass, disabledClass]} aria-disabled={disabled}>
  <!-- svelte-ignore a11y_label_has_associated_control (details n'est pas labellisable : le libellé nomme le summary et le groupe de cases via aria-labelledby) -->
  <label class="fr-label" id={idLibelle}>
    {label}
    {#if hint}
      <span class="fr-hint-text">{hint}</span>
    {/if}
  </label>
  <details
    class="fr-select"
    {id}
    bind:open
    name={id}
    aria-disabled={disabled}
    onchange={handleChange}
    {@attach fromAction(clickOutside, () => closeDropdown)}
    {@attach fromAction(pressEscape, () => closeDropdown)}
  >
    <summary
      bind:this={summary}
      id={idResume}
      aria-labelledby={aUnLibelle ? `${idLibelle} ${idResume}` : undefined}
      aria-describedby={status ? idMessages : undefined}
      aria-disabled={disabled}
      tabindex={disabled ? -1 : undefined}
      onclick={closeDropdown}
      {@attach fromAction(stopPropagation, () => undefined)}
    >
      {message}
    </summary>
    <div
      class="fr-select__dropdown"
      role="group"
      aria-labelledby={aUnLibelle ? idLibelle : undefined}
      {@attach fromAction(stopPropagation, () => undefined)}
      {@attach fromAction(trapFocus, () => undefined)}
    >
      {#each options as { id: idOption, value, label: libelleOption } (idOption)}
        <div class={["fr-fieldset__element", "fr-fieldset__element--inline"]}>
          <div class={["fr-checkbox-group", "fr-checkbox-group--sm"]}>
            <input
              type="checkbox"
              id={idOption}
              {disabled}
              {value}
              bind:group={currentValues}
              aria-describedby={status ? idMessages : undefined}
            />
            <label class="fr-label" for={idOption}>
              {libelleOption}
              {#if hint}
                <span class="fr-hint-text">{hint}</span>
              {/if}
            </label>
          </div>
        </div>
      {/each}
    </div>
  </details>

  <slot name="messages-group">
    <DsfrMessagesGroup {id} {status} {errorMessage} {validMessage} />
  </slot>
</div>

<style lang="scss">
  @use "@gouvfr/dsfr/src/module/disabled/mixin/colors";
  @use "@gouvfr/dsfr/src/dsfr/component/form/main" as *;
  @use "@gouvfr/dsfr/src/dsfr/component/select/main" as *;
  @use "@gouvfr/dsfr/src/dsfr/component/checkbox/main" as *;

  details {
    border-radius: 0.25rem 0.25rem 0 0;
    position: relative;

    summary {
      border-radius: 0.25rem 0.25rem 0 0;
      cursor: pointer;
      list-style: none;
      margin: -8px -40px -8px -16px;
      padding: 8px 40px 8px 16px;

      &::marker,
      &::-webkit-details-marker {
        display: none;
      }
    }
  }

  details summary:focus,
  details summary:focus-visible,
  details[open] summary {
    outline: 2px solid #0a76f6;
    outline-offset: 2px;
  }

  .fr-select-group--disabled summary {
    @include colors.colors(
      (
        legacy: false,
        text: true,
        box-shadow: bottom-2-in,
      )
    );
    cursor: not-allowed;
    pointer-events: none;
  }

  .fr-select {
    width: auto;
  }

  .fr-select__dropdown {
    background-color: #ffffff;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
    box-sizing: border-box;
    display: grid;
    padding: 1rem;
    width: var(--dropdown-width, 100%);

    position: absolute;
    left: 0;
    top: 100%;
    z-index: 100;
  }

  .fr-checkbox-group,
  .fr-checkbox-group input[type="checkbox"],
  .fr-checkbox-group label {
    cursor: pointer;

    input[type="checkbox"]:focus + label:before {
      outline: 2px solid #0a76f6;
      outline-offset: 2px;
    }
  }
</style>
