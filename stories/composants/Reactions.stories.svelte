<script module lang="ts">
  import { expect, userEvent } from "storybook/test";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import Reactions from "$lib/composants/Reactions.svelte";

  const { Story } = defineMeta({
    title: "Composants/Lab ANSSI/Reactions",
    component: Reactions,
    args: {
      reactions: [
        { id: "1", emoji: "🔥", compteur: 9 },
        { id: "2", emoji: "❤️", compteur: 12, actif: true },
        { id: "3", emoji: "👍", compteur: 34 },
      ],
      variant: "tertiaire-sans-bordure",
      tooltipTexte: "Ajouter une réaction",
      tooltipId: "tooltipReactions",
    },
    argTypes: {
      onajouteReaction: {
        description: "Déclenché lorsqu'une réaction est ajoutée.<br>" + "`detail: string`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<string>" },
        },
        control: false,
      },
      onsupprimeReaction: {
        description: "Déclenché lorsqu'une réaction est retirée.<br>" + "`detail: string`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<string>" },
        },
        control: false,
      },
    },
    parameters: {
      actions: { handles: ["ajouteReaction", "supprimeReaction"] },
      layout: "centered",
    },
    render: template,
  });

  type Args = ComponentProps<Reactions>;
</script>

{#snippet template(args: Args)}
  <Reactions
    reactions={args.reactions}
    variant={args.variant}
    tooltipTexte={args.tooltipTexte}
    tooltipId={args.tooltipId}
  ></Reactions>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector("[class*=reactions]");
    type Reaction = { id: string; emoji: string; compteur?: number | null; actif?: boolean };
    const reactionsArgs = ((args as Record<string, unknown>).reactions ?? []) as Reaction[];
    const reactionsAvecCompteur = reactionsArgs.filter((r) => r.compteur);
    const reactionsActives = reactionsArgs.filter((r) => r.actif);

    await step("Le composant est rendu", async () => {
      await expect(el).toBeTruthy();
    });

    await step("Les boutons de réaction sont rendus", async () => {
      const conteneur = el?.querySelector(".lab-anssi-reactions > .lab-anssi-reactions__conteneur");
      const boutons = conteneur?.querySelectorAll(".lab-anssi-reactions__bouton");

      await expect(boutons?.length).toBe(reactionsAvecCompteur.length);
    });

    await step("Les compteurs de réaction sont affichés", async () => {
      const compteurs = el?.querySelectorAll(".lab-anssi-reactions__compteur");

      for (let i = 0; i < reactionsAvecCompteur.length; i++) {
        await expect(compteurs?.[i]?.textContent?.trim()).toBe(
          String(reactionsAvecCompteur[i].compteur),
        );
      }
    });

    await step("Le bouton d'ajout de réaction est présent", async () => {
      const trigger = el?.querySelector("button[popovertarget]");

      await expect(trigger).toBeTruthy();
    });

    await step("Les réactions actives ont l'attribut aria-pressed", async () => {
      const pressed = el?.querySelectorAll(
        '.lab-anssi-reactions > .lab-anssi-reactions__conteneur [aria-pressed="true"]',
      );

      await expect(pressed?.length).toBe(reactionsActives.length);
    });

    await step("Le clic sur une réaction inactive l'active", async () => {
      const boutons = el?.querySelectorAll<HTMLButtonElement>(
        ".lab-anssi-reactions > .lab-anssi-reactions__conteneur > .lab-anssi-reactions__bouton",
      );
      const boutonInactif = Array.from(boutons ?? []).find(
        (b) => b.getAttribute("aria-pressed") === "false",
      );

      await userEvent.click(boutonInactif!);

      await expect(boutonInactif?.getAttribute("aria-pressed")).toBe("true");
    });

    await step("Le clic sur une réaction active la désactive", async () => {
      const boutons = el?.querySelectorAll<HTMLButtonElement>(
        ".lab-anssi-reactions > .lab-anssi-reactions__conteneur > .lab-anssi-reactions__bouton",
      );
      const boutonActif = Array.from(boutons ?? []).find(
        (b) => b.getAttribute("aria-pressed") === "true",
      );

      await userEvent.click(boutonActif!);

      await expect(boutonActif?.getAttribute("aria-pressed")).toBe("false");
    });
  }}
/>

<Story name="Variation tertiaire" args={{ variant: "tertiaire" }} />
