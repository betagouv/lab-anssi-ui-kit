<script module lang="ts">
  import { expect, userEvent, waitFor } from "storybook/test";
  import { defineMeta, type StoryContext } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import ConteneurStory from "./legacy/ConteneurStory.svelte";
  import SuiteCyber from "$lib/composants/SuiteCyber.svelte";

  const { Story } = defineMeta({
    title: "Composants/Lab ANSSI/Suite Cyber",
    component: SuiteCyber,
    render: template,
  });

  type Args = ComponentProps<SuiteCyber>;
</script>

{#snippet template(_args: Args, context: StoryContext<Args>)}
  <ConteneurStory alignement="droite">
    <lab-anssi-bouton-suite-cyber-navigation
      source-utm={context.globals.theme || "MonServiceSécurisé"}
    ></lab-anssi-bouton-suite-cyber-navigation>
  </ConteneurStory>
{/snippet}

<Story name="Par défaut" />

<Story
  name="Par défaut (Test avec Play Function)"
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector("lab-anssi-bouton-suite-cyber-navigation");

    await step("Le composant est rendu", async () => {
      await expect(el?.shadowRoot).toBeTruthy();
    });

    await step("Le texte 'La Suite Cyber' est visible", async () => {
      const texte = el?.shadowRoot?.querySelector(".sr-only");

      await expect(texte?.textContent?.trim()).toBe("La Suite Cyber");
    });

    await step("Le bouton est fermé par défaut", async () => {
      const bouton = el?.shadowRoot?.querySelector("button[aria-expanded]");

      await expect(bouton?.getAttribute("aria-expanded")).toBe("false");
    });

    await step("Le panneau est masqué par défaut", async () => {
      await expect(el?.hasAttribute("data-open")).toBe(false);
    });

    await step("Le panneau s'ouvre au clic sur le bouton", async () => {
      const bouton = el?.shadowRoot?.querySelector("button[aria-expanded]");

      await userEvent.click(bouton!);

      await expect(bouton?.getAttribute("aria-expanded")).toBe("true");

      await expect(el?.hasAttribute("data-open")).toBe(true);
    });

    await step("Le contenu du panneau est affiché dans un dialog accessible", async () => {
      await waitFor(() => {
        const panneau = el?.shadowRoot?.querySelector(".conteneur");

        expect(panneau).toBeTruthy();
        expect(panneau?.getAttribute("role")).toBe("dialog");
        expect(panneau?.getAttribute("aria-label")).toBe("La Suite Cyber");

        const liens = panneau?.querySelectorAll(".services a");

        expect(liens?.length).toBe(6);
        expect(liens?.[0]?.getAttribute("target")).toBe("_blank");

        const texte = el?.shadowRoot?.textContent;

        expect(texte).toContain("Accéder au site de l’ANSSI");
        expect(texte).toContain("Protéger son organisation");
        expect(texte).toContain("Piloter la sécurité de ses systèmes");
        expect(texte).toContain("Suivre les alertes de sécurité");
        expect(texte).toContain("S’orienter vers les métiers cyber");
        expect(texte).toContain("Développer ses compétences cyber");
      });
    });

    await step("Le panneau se ferme au re-clic sur le bouton", async () => {
      const bouton = el?.shadowRoot?.querySelector("button[aria-expanded]");

      await userEvent.click(bouton!);

      await expect(bouton?.getAttribute("aria-expanded")).toBe("false");

      await expect(el?.hasAttribute("data-open")).toBe(false);
    });

    await step("Le panneau se ferme avec le bouton Fermer", async () => {
      const bouton = el?.shadowRoot?.querySelector("button[aria-expanded]");

      await userEvent.click(bouton!);

      await waitFor(() => {
        expect(bouton?.getAttribute("aria-expanded")).toBe("true");
      });

      const boutonFermer = el?.shadowRoot?.querySelector<HTMLElement>(".fermeture dsfr-button");
      const boutonInterne = boutonFermer?.shadowRoot?.querySelector<HTMLElement>("button");
      await userEvent.click(boutonInterne!);

      await waitFor(() => {
        expect(bouton?.getAttribute("aria-expanded")).toBe("false");
        expect(el?.hasAttribute("data-open")).toBe(false);
      });
    });

    await step("Le panneau se ferme avec Escape", async () => {
      const bouton = el?.shadowRoot?.querySelector("button[aria-expanded]");

      await userEvent.click(bouton!);
      await expect(bouton?.getAttribute("aria-expanded")).toBe("true");

      await userEvent.keyboard("{Escape}");

      await waitFor(() => {
        expect(bouton?.getAttribute("aria-expanded")).toBe("false");
        expect(el?.hasAttribute("data-open")).toBe(false);
      });
    });

    await step("Le panneau se ferme au clic extérieur", async () => {
      const bouton = el?.shadowRoot?.querySelector("button[aria-expanded]");

      await userEvent.click(bouton!);
      await expect(bouton?.getAttribute("aria-expanded")).toBe("true");

      await userEvent.click(canvasElement);

      await waitFor(() => {
        expect(bouton?.getAttribute("aria-expanded")).toBe("false");
        expect(el?.hasAttribute("data-open")).toBe(false);
      });
    });
  }}
/>

<Story
  name="Services personnalisés"
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector<HTMLElement>("lab-anssi-bouton-suite-cyber-navigation");

    await step("Injecte une liste de services personnalisés", async () => {
      (el as HTMLElement & { services: unknown[] }).services = [
        {
          nom: "CyberVigie",
          description: "Surveiller les menaces en temps réel",
          lien: "https://example.com/vigie",
          icone: "eye-line",
        },
        {
          nom: "CyberDiag",
          description: "Diagnostiquer le niveau de sécurité",
          lien: "https://example.com/diag",
          icone: "stethoscope-line",
        },
        {
          nom: "CyberFormation",
          description: "Se former à la cybersécurité",
          lien: "https://example.com/formation",
          icone: "graduation-cap-line",
        },
      ];
    });

    await step("Ouvre le panneau et vérifie les services personnalisés", async () => {
      const bouton = el?.shadowRoot?.querySelector("button[aria-expanded]");

      await userEvent.click(bouton!);

      await waitFor(() => {
        const liens = el?.shadowRoot?.querySelectorAll(".services a");

        expect(liens?.length).toBe(3);

        const texte = el?.shadowRoot?.textContent;

        expect(texte).toContain("CyberVigie");
        expect(texte).toContain("CyberDiag");
        expect(texte).toContain("CyberFormation");
        expect(texte).toContain("Surveiller les menaces en temps réel");

        expect(liens?.[0]?.getAttribute("href")).toBe("https://example.com/vigie");
      });
    });
  }}
/>
