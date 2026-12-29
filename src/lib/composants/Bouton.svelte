<script lang="ts">
  import Icone from "$lib/composants/Icone.svelte";

  export interface BoutonProps {
    titre?: string;
    variante: "primaire" | "tertiaire" | "tertiaire-sans-bordure";
    taille: "sm" | "md" | "lg";
    icone?: string | undefined;
    positionIcone?: "sans" | "seule" | "droite" | "gauche";
    actif?: boolean;
    largeurMaximale?: boolean;
  }

  let {
    titre = undefined,
    variante,
    taille,
    icone = undefined,
    positionIcone = "sans",
    actif = true,
    largeurMaximale = false,
  }: BoutonProps = $props();
</script>

<button
  class={`bouton ${variante} ${taille} icone-${positionIcone}`}
  class:largeur-maximale={largeurMaximale}
  title={positionIcone === "seule" ? titre : ""}
  disabled={!actif}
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
</button>

<style lang="scss">
  @use "../styles/apparence-bouton.scss";
</style>
