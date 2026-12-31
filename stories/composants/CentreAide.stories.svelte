<script module lang="ts">
  import { expect, userEvent } from "storybook/test";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import CentreAide from "$lib/composants/CentreAide.svelte";
  import ConteneurStory from "./legacy/ConteneurStory.svelte";

  const { Story } = defineMeta({
    title: "Composants/Lab ANSSI/Centre d'aide",
    component: CentreAide,
    args: {
      nomService: "MonServiceSécurisé",
      liens: JSON.stringify([
        {
          texte: "💬 Nous contacter par chat",
          href: "https://aide.messervices.cyber.gouv.fr/fr/?chat=ouvert",
        },
        {
          texte: "🙌 Consulter la F.A.Q.",
          href: "https://aide.messervices.cyber.gouv.fr/fr",
        },
        {
          texte: "🎬 Faire une action 'custom'",
          preventDefault: true,
          id: "action-custom",
        },
      ]),
    },
    argTypes: {
      onlienclique: {
        description:
          "Déclenché au clic sur un lien du centre d'aide.<br>" +
          "`detail: { target: HTMLAnchorElement }`",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<{ target: HTMLAnchorElement }>" },
        },
        control: false,
      },
    },
    parameters: {
      actions: { handles: ["lienclique"] },
    },
    render: template,
  });

  type Args = ComponentProps<CentreAide>;
</script>

{#snippet template(args: Args)}
  <ConteneurStory>
    <CentreAide nomService={args.nomService} liens={args.liens} />
  </ConteneurStory>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ canvasElement, step }) => {
    await step("Le composant est rendu", async () => {
      const container = canvasElement.querySelector(".declencheur-centre-aide");
      await expect(container).toBeTruthy();
    });

    await step("Le centre d'aide s'ouvre au clic sur le déclencheur", async () => {
      const button = canvasElement.querySelector("button");
      await userEvent.click(button!);

      const titre = canvasElement.querySelector(".titre");
      await expect(titre?.textContent?.trim()).toBe("Centre d'aide");
    });

    await step("Le centre d'aide se ferme au clic sur Fermer", async () => {
      const buttons = canvasElement.querySelectorAll("button");
      const boutonFermer = Array.from(buttons ?? []).find(
        (b) => b.textContent?.trim() === "Fermer",
      );
      await userEvent.click(boutonFermer!);

      const allButtons = canvasElement.querySelectorAll("button");
      const declencheur = Array.from(allButtons ?? []).find(
        (b) => b.textContent?.trim() === "Centre d'aide",
      );
      await expect(declencheur).toBeTruthy();
    });
  }}
/>
