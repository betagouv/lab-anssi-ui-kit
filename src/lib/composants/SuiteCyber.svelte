<svelte:options
  customElement={{
    props: {
      sourceUtm: { attribute: "source-utm", type: "String" },
    },
    extend: avecEnregistrementIdempotent(
      "lab-anssi-bouton-suite-cyber-navigation",
      withIconsStyleSheet,
    ),
  }}
/>

<script lang="ts">
  import { slide } from "svelte/transition";

  import { srcAsset } from "$lib/assets/assets.js";
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  import Icone from "$lib/composants/Icone.svelte";
  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";

  const gauffre = srcAsset("/icones/bouton-gauffre.svg");

  export interface Service {
    nom: string;
    description: string;
    lien: string;
    icone: string;
    classeTracking?: string;
  }

  export interface SuiteCyberProps {
    sourceUtm?: string;
    services?: Service[];
  }

  let { sourceUtm, services }: SuiteCyberProps = $props();

  const parametresUtm = $derived(
    sourceUtm ? `?utm_campaign=suite-cyber&utm_source=${encodeURIComponent(sourceUtm)}` : "",
  );

  const servicesParDefaut: Service[] = $derived([
    {
      nom: "ANSSI",
      description: "Accéder au site de l’ANSSI",
      lien: `https://cyber.gouv.fr${parametresUtm}`,
      icone: "government-line",
    },
    {
      nom: "MesServicesCyber",
      description: "Protéger son organisation",
      lien: `https://messervices.cyber.gouv.fr${parametresUtm}`,
      icone: "shield-line",
    },
    {
      nom: "MonServiceSécurisé",
      description: "Piloter la sécurité de ses systèmes",
      lien: `https://monservicesecurise.cyber.gouv.fr${parametresUtm}`,
      icone: "dashboard-3-line",
      classeTracking: "mss",
    },
    {
      nom: "CERT-FR",
      description: "Suivre les alertes de sécurité",
      lien: `https://www.cert.ssi.gouv.fr${parametresUtm}`,
      icone: "alarm-warning-line",
      classeTracking: "cert-fr",
    },
    {
      nom: "DemainSpécialisteCyber",
      description: "S’orienter vers les métiers cyber",
      lien: `https://demainspecialiste.cyber.gouv.fr${parametresUtm}`,
      icone: "signpost-line",
    },
    {
      nom: "SecNumAcadémie",
      description: "Développer ses compétences cyber",
      lien: `https://secnumacademie.gouv.fr${parametresUtm}`,
      icone: "graduation-cap-line",
    },
  ]);

  const libelleSuiteCyber = "La Suite Cyber";
  const listeDesServices: Service[] = $derived(services ?? servicesParDefaut);
  const idPanneau = $props.id();

  let estOuvert: boolean = $state(false);
  let boutonDeclencheurRef: HTMLButtonElement | undefined = $state();
  let panneauConteneurRef: HTMLDivElement | undefined = $state();

  /**
   * Ferme le panneau et restitue le focus au bouton déclencheur.
   */
  function fermer() {
    estOuvert = false;
    boutonDeclencheurRef?.focus();
  }

  /**
   * Place le focus sur l'élément fourni, puis sur son premier élément interactif
   * interne lorsqu'il possède un shadow DOM.
   *
   * @param el Élément sur lequel placer le focus initialement.
   */
  function focuserElementInterne(el: HTMLElement) {
    el.focus();

    if (el.shadowRoot) {
      el.shadowRoot.querySelector<HTMLElement>("button, a[href], input, [tabindex]")?.focus();
    }
  }

  /**
   * Retourne les éléments pouvant recevoir le focus dans le panneau.
   *
   * @returns Les éléments focusables du panneau.
   */
  function obtenirElementsFocusables(): HTMLElement[] {
    if (!panneauConteneurRef) return [];

    return [
      ...panneauConteneurRef.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), dsfr-button:not([disabled])",
      ),
    ];
  }

  /**
   * Ferme le panneau lorsqu'un utilisateur appuie sur la touche Échap.
   *
   * @param event Événement clavier déclenché par l'utilisateur.
   */
  function fermerAvecLaToucheEchap(event: KeyboardEvent) {
    if (estOuvert && event.key === "Escape") {
      fermer();
    }
  }

  /**
   * Ferme le panneau lorsqu'un clic est effectué en dehors de son hôte.
   *
   * @param event Événement de clic déclenché sur la fenêtre.
   */
  function fermerAuClicSurLaFenetre(event: MouseEvent) {
    if (!estOuvert) return;
    const hote = $host();
    if (hote && !event.composedPath().includes(hote)) {
      fermer();
    }
  }

  /**
   * Gère les interactions clavier du panneau.
   *
   * @param event Événement clavier déclenché par l'utilisateur.
   */
  function gereLesEvenementsClavier(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.stopPropagation();
      fermer();
      return;
    }

    if (event.key !== "Tab" || !panneauConteneurRef) return;

    const elementsFocusables = obtenirElementsFocusables();
    if (elementsFocusables.length === 0) return;

    const racine = panneauConteneurRef.getRootNode() as ShadowRoot;
    const elementActif = racine.activeElement;
    const premier = elementsFocusables[0];
    const dernier = elementsFocusables[elementsFocusables.length - 1];

    if (event.shiftKey && (elementActif === premier || elementActif === panneauConteneurRef)) {
      event.preventDefault();
      focuserElementInterne(dernier);
    } else if (!event.shiftKey && elementActif === dernier) {
      event.preventDefault();
      focuserElementInterne(premier);
    }
  }

  $effect(() => {
    $host()?.toggleAttribute("data-open", estOuvert);
  });

  $effect(() => {
    if (estOuvert && panneauConteneurRef) {
      const premierLien = panneauConteneurRef.querySelector<HTMLElement>("a[href]");

      if (premierLien) {
        premierLien.focus();
      } else {
        panneauConteneurRef.focus();
      }
    }
  });

  $effect(() => {
    if (!estOuvert) return;

    window.addEventListener("keydown", fermerAvecLaToucheEchap);
    window.addEventListener("click", fermerAuClicSurLaFenetre);

    return () => {
      window.removeEventListener("keydown", fermerAvecLaToucheEchap);
      window.removeEventListener("click", fermerAuClicSurLaFenetre);
    };
  });
</script>

<div class="suite-cyber">
  <div class="navigation">
    <button
      bind:this={boutonDeclencheurRef}
      class={["bouton-declencheur", { active: estOuvert }]}
      aria-expanded={estOuvert}
      aria-controls={idPanneau}
      onclick={() => {
        estOuvert = !estOuvert;
      }}
      title={libelleSuiteCyber}
      type="button"
    >
      <img src={gauffre} alt="" />
      <span class="sr-only">{libelleSuiteCyber}</span>
    </button>
  </div>

  {#if estOuvert}
    <div
      bind:this={panneauConteneurRef}
      class="conteneur"
      id={idPanneau}
      role="dialog"
      aria-label={libelleSuiteCyber}
      tabindex="-1"
      onkeydown={gereLesEvenementsClavier}
      transition:slide
    >
      <div class="fermeture">
        <DsfrButton label="Fermer" preset="close" onclick={fermer} />
      </div>

      <ul class="services" role="list">
        {#each listeDesServices as service (service.nom)}
          <li class="item">
            <a
              class={["service", service.classeTracking]}
              target="_blank"
              rel="noopener"
              href={service.lien}
              title={`${service.nom} - nouvelle fenêtre`}
            >
              <span class="service-icone">
                <Icone nom={service.icone} />
              </span>
              <div class="service-contenu">
                <span class="service-nom">{service.nom}</span>
                <span class="service-description">{service.description}</span>
              </div>
            </a>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</div>

<style lang="scss">
  @import "@gouvfr/dsfr/src/dsfr/core/index";
  @import "@gouvfr/dsfr/src/dsfr/core/style/action/module/focus";

  .suite-cyber {
    --background-transparent-hover: rgba(0, 0, 0, 0.04);

    @include a-partir-de(desktop-dsfr) {
      position: relative;
    }
  }

  .bouton-declencheur {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--background-overlap-grey);
    border-width: 0;
    cursor: pointer;
    padding: 0;
    height: rem(40px);
    width: rem(40px);

    @include a-partir-de(desktop-dsfr) {
      height: rem(32px);
      width: rem(32px);
    }

    &:hover {
      background-color: var(--background-transparent-hover);
    }

    &:active,
    &.active {
      background-color: var(--background-open-blue-france-hover);
    }

    img {
      display: block;
      width: 1.5rem;
      height: 1.5rem;

      @include a-partir-de(desktop-dsfr) {
        width: 1rem;
        height: 1rem;
      }
    }
  }

  .conteneur {
    background-color: var(--background-overlap-grey);
    box-sizing: border-box;
    padding: 1rem;
    width: 100vw;
    height: 100vh;
    position: fixed;
    top: 0;
    left: 0;
    overflow-y: scroll !important; // On force le scroll pour éviter qu'il soit masqué durant l'animation
    overflow-x: hidden;
    z-index: var(--suite-cyber-z-index, $z-index-au-dessus);

    @include a-partir-de(desktop-dsfr) {
      position: absolute;
      top: 100%;
      right: 0;
      left: unset;
      width: rem(340px);
      height: unset;
      box-shadow: 0px 4px 12px 0px rgba(0, 0, 18, 0.16);
    }
  }

  .fermeture {
    margin-block-end: 1rem;

    @include a-partir-de(desktop-dsfr) {
      @include visually-hidden();
    }
  }

  .services {
    border: 1px solid var(--border-default-grey);
    list-style-type: none;
    margin-block: 0;
    padding: 0;
  }

  .item {
    position: relative;

    &:not(:last-child) {
      &::after {
        content: "";
        display: block;
        border-bottom: 1px solid var(--border-default-grey);
        position: absolute;
        left: rem(12px);
        right: rem(12px);
        bottom: 0;
      }
    }
  }

  .service {
    display: flex;
    gap: rem(12px);
    align-items: center;
    text-decoration: none;
    color: var(--text-title-grey);
    padding: rem(12px);
    box-sizing: border-box;
    text-align: left;

    &-icone {
      --icon-size: 1.5rem;

      color: var(--text-action-high-blue-france);
      flex-shrink: 0;
    }

    &-contenu {
      padding-block: rem(2px) rem(4px);
      box-sizing: border-box;
    }

    &-nom {
      display: block;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.5rem;
      margin-block-end: rem(4px);
    }

    &-description {
      color: var(--text-mention-grey);
      font-size: 0.75rem;
      font-weight: 400;
      line-height: 1.25rem;
      display: block;
    }

    &:hover {
      background: var(--background-transparent-hover);
    }

    &:active {
      background: var(--background-transparent-active, rgba(0, 0, 0, 0.08));
    }
  }

  .sr-only {
    @include visually-hidden();
  }
</style>
