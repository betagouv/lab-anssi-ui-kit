<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      label: { attribute: "label", type: "String" },
      hideLabel: { attribute: "hide-label", type: "Boolean" },
      hint: { attribute: "hint", type: "String" },
      hintId: { attribute: "hint-id", type: "String" },
      disabled: { attribute: "disabled", type: "Boolean" },
      checked: { attribute: "checked", type: "Boolean" },
      border: { attribute: "border", type: "Boolean" },
      state: { attribute: "state", type: "Boolean" },
      status: { attribute: "status", type: "String" },
      errorMessage: { attribute: "error-message", type: "String" },
      validMessage: { attribute: "valid-message", type: "String" },
      form: { attribute: "form", type: "String" },
      required: { attribute: "required", type: "Boolean" },
    },
    extend: avecEnregistrementIdempotent("dsfr-toggle"),
  }}
/>

<script lang="ts">
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";
  import DsfrMessagesGroup from "./DsfrMessagesGroup.svelte";

  setThemeable($host());

  type Status = "default" | "valid" | "error";
  export interface DsfrToggleProps {
    /** Attribut id de l'input */
    id?: string;
    /** Libellé de l'interrupteur */
    label?: string;
    /** Permet de masquer le label */
    hideLabel?: boolean;
    /** Texte additionnel de l'interrupteur */
    hint?: string;
    /** ID du texte additionnel de l'interrupteur */
    hintId?: string;
    /** Désactive l'interrupteur */
    disabled?: boolean;
    /** Coche l'interrupteur */
    checked?: boolean;
    /** Ajoute une bordure sous l'interrupteur */
    border?: boolean;
    /** Place le libellé sur la gauche */
    left?: boolean;
    /** Ajoute les libellés "activé"/"désactivé" sous le champ */
    state?: boolean;
    /** Statut du message */
    status?: Status;
    /** Texte du message d'erreur */
    errorMessage?: string;
    /** Texte du message de succès */
    validMessage?: string;
    /** Attribut form du composant */
    form?: string;
    /** Attribut required de la checkbox */
    required?: boolean;
    /** Callback appelé lors du changement d'état de l'interrupteur */
    onvaluechanged?: (checked: boolean) => void;
  }

  const uid = $props.id();

  let {
    id = uid,
    label,
    hideLabel = false,
    hint,
    hintId = `${uid}-hint`,
    disabled = false,
    checked = $bindable(),
    border = false,
    left = false,
    state = false,
    status = "default",
    errorMessage,
    validMessage,
    form,
    required,
    onvaluechanged,
    ...restProps
  }: DsfrToggleProps = $props();

  const ariaDescribedBy = $derived.by(() => {
    const ids = [];

    if (hint) ids.push(hintId);
    if (status === "error" || status === "valid") ids.push(`${id}-messages`);

    return ids.join(" ") || undefined;
  });

  const isLabelEmpty = $derived(label === "");

  function handleChange(event: Event) {
    const target = event.target as HTMLInputElement;
    onvaluechanged?.(target.checked);
    $host()?.dispatchEvent(
      new CustomEvent("valuechanged", { detail: target.checked, bubbles: true }),
    );
  }
</script>

<div
  class={[
    "fr-toggle",
    `fr-toggle--${status}`,
    {
      "fr-toggle--border-bottom": border,
      "fr-toggle--label-left": left,
      "fr-toggle--hide-label": (hideLabel || isLabelEmpty) && !left,
    },
  ]}
>
  <input
    type="checkbox"
    class="fr-toggle__input"
    aria-describedby={ariaDescribedBy}
    {id}
    {disabled}
    bind:checked
    onchange={handleChange}
    {form}
    {required}
    {...restProps}
  />
  <label
    for={id}
    class="fr-toggle__label"
    data-fr-checked-label={state ? "Activé" : undefined}
    data-fr-unchecked-label={state ? "Désactivé" : undefined}
    style={state ? "--toggle-status-width: 2.5rem;" : undefined}
  >
    <span><span class={{ "fr-sr-only": (hideLabel || isLabelEmpty) && !left }}>{label}</span></span>
  </label>
  {#if hint || $$slots.hint}
    <p id={hintId} class="fr-hint-text">
      <slot name="hint">
        {hint}
      </slot>
    </p>
  {/if}

  <slot name="messages-group">
    <DsfrMessagesGroup {id} {status} {errorMessage} {validMessage} />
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
  @import "@gouvfr/dsfr/src/dsfr/core/style/typography/module/paragraph";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/box-sizing";
  @import "@gouvfr/dsfr/src/dsfr/core/style/reset/module/tap-highlight";
  @import "@gouvfr/dsfr/src/dsfr/core/style/scheme";
  @include _core-scheme;
  // DSFR Components
  @import "@gouvfr/dsfr/dist/component/form/form.main.css";
  @import "@gouvfr/dsfr/dist/component/toggle/toggle.main.css";

  @include set-shadow-host();
  @include set-dsfr-sizing("toggle") {
    $toggle-width: 40px;
    $half-grip: 12px;

    input[type="checkbox"] {
      &:checked ~ .fr-toggle__label {
        &::after,
        &::before {
          --data-uri-svg: none;
        }

        &::before {
          background-color: var(--background-active-blue-france);
        }

        span::after {
          --color-icon-check: var(--border-action-high-blue-france);

          @include set-icon-check(var(--color-icon-check)) {
            --checkmark-size: 16px;

            position: absolute;
            left: calc($toggle-width - $half-grip);
            top: $half-grip;
            transform: translate(-50%, -50%);
            z-index: 1;
          }
        }
      }

      &:disabled ~ .fr-toggle__label {
        &::before {
          --data-uri-svg: none;
          --color-label-shadow: var(--border-disabled-grey);
        }

        span::after {
          --color-icon-check: var(--text-disabled-grey);
        }
      }
    }

    label::before {
      --data-uri-svg: none;
      box-shadow: inset 0 0 0 1px var(--color-label-shadow, currentColor);
    }

    &--label-left input[type="checkbox"]:checked ~ .fr-toggle__label {
      span::after {
        left: calc(100% - $half-grip);
      }
    }

    &--hide-label {
      label::before {
        margin-right: 0;
      }
    }
  }

  .fr-sr-only {
    @include visually-hidden();
  }
</style>
