<svelte:options
  customElement={{
    props: {
      titre: { reflect: false, type: "String", attribute: "titre" },
      href: { reflect: false, type: "String", attribute: "href" },
      variante: { reflect: false, type: "String", attribute: "variante" },
      taille: { reflect: false, type: "String", attribute: "taille" },
      icone: { reflect: false, type: "String", attribute: "icone" },
      apparence: { reflect: false, type: "String", attribute: "apparence" },
      cible: { reflect: false, type: "String", attribute: "cible" },
      positionIcone: { reflect: false, type: "String", attribute: "position-icone" },
      actif: { reflect: false, type: "Boolean", attribute: "actif" },
      largeurMaximale: { reflect: false, type: "Boolean", attribute: "largeur-maximale" },
    },
    extend: avecEnregistrementIdempotent("lab-anssi-lien", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  import Icone from "$lib/composants/Icone.svelte";

  export interface LienProps {
    titre?: string;
    href: string;
    variante: "primaire" | "tertiaire" | "tertiaire-sans-bordure";
    taille: "sm" | "md" | "lg";
    icone?: string | undefined;
    apparence?: "lien" | "bouton" | "lien-texte";
    cible?: string | undefined;
    positionIcone?: "sans" | "seule" | "droite" | "gauche";
    actif?: boolean;
    largeurMaximale?: boolean;
  }

  let {
    titre = undefined,
    href,
    variante,
    taille,
    icone = undefined,
    apparence = "lien",
    cible = undefined,
    positionIcone = "sans",
    actif = true,
    largeurMaximale = false,
  }: LienProps = $props();
</script>

<a
  class={[
    `${variante} ${taille} icone-${positionIcone} ${apparence}`,
    { "largeur-maximale": largeurMaximale },
  ]}
  {href}
  target={cible}
  title={positionIcone === "seule" ? titre : ""}
  aria-disabled={!actif}
>
  {#if (positionIcone === "gauche" || positionIcone === "seule") && icone}
    <Icone nom={icone} taille={taille === "lg" ? "md" : "sm"} />
  {/if}
  {#if positionIcone !== "seule"}
    <span><slot>{titre}</slot></span>
  {/if}
  {#if positionIcone === "droite" && icone}
    <Icone nom={icone} taille={taille === "lg" ? "md" : "sm"} />
  {/if}
  {#if cible === "_blank"}
    <Icone nom="external-link-line" />
  {/if}
</a>

<style lang="scss">
  @use "../styles/apparence-bouton.scss";

  .bouton {
    text-decoration: none;
  }

  .lien-texte {
    color: inherit;
    display: inline-flex;
    gap: 2px;
    align-items: center;
    width: fit-content;
    text-decoration: none;
    position: relative;

    &:before {
      content: "";
      position: absolute;
      bottom: 0.2em;
      left: 0;
      width: 100%;
      height: 1px;
      background-color: currentColor;
    }

    &:hover {
      &:before {
        bottom: calc(0.2em - 1px);
        height: 2px;
      }
    }
  }

  .lien {
    color: $couleur-lien;
    display: inline-flex;
    gap: 8px;
    align-items: center;
    width: fit-content;
    text-decoration: none;
    position: relative;

    &.sm {
      font-size: 0.875rem;
      line-height: 1.5rem;
    }

    &.md {
      font-size: 1rem;
      line-height: 1.5rem;
    }

    &.lg {
      font-size: 1.125rem;
      line-height: 1.75rem;
    }

    &:before {
      content: "";
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 1px;
      background-color: $couleur-lien;
    }

    &:hover {
      &:before {
        bottom: -1px;
        height: 2px;
      }
    }

    &:active {
      background: rgb(0, 0, 0, 8%);
    }

    &:focus-visible {
      outline: 2px solid #0a76f6;
      outline-offset: 2px;
    }
  }
</style>
