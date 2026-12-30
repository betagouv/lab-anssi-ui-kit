<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    noticeArgs,
    noticeArgTypes,
  } from "@gouvfr/dsfr/src/dsfr/component/notice/template/stories/notice-arg-types.js";

  import DsfrNotice from "$lib/dsfr/DsfrNotice.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Notice",
    component: DsfrNotice,
    args: noticeArgs,
    argTypes: noticeArgTypes,
    parameters: {
      docs: {
        description: {
          component:
            "Le bandeau d’information importante permet aux utilisateurs de voir ou d’accéder à une information importante et temporaire.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/bandeau-d-information-importante)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-notice"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrNotice>;
</script>

{#snippet template(args: Args)}
  <DsfrNotice
    title={args.title}
    hasDescription={args.hasDescription || undefined}
    desc={args.desc}
    hasIcon={args.hasIcon || undefined}
    icon={args.icon}
    type={args.type}
    markup={args.markup}
    notice={args.notice || undefined}
    dismissible={args.dismissible || undefined}
    hasLink={args.hasLink || undefined}
    linkLabel={args.linkLabel}
    linkTitle={args.linkTitle}
    linkHref={args.linkHref}
    blank={args.blank || undefined}
    buttonLabel={args.buttonLabel}
  ></DsfrNotice>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-notice");
    const type = (args as unknown as { type?: string }).type ?? "info";

    await step("Le bandeau a la classe de type correspondante", async () => {
      const notice = el;

      await expect(notice?.classList.contains(`fr-notice--${type}`)).toBe(true);
    });

    await step("Le titre est affiché", async () => {
      const title = el?.querySelector(".fr-notice__title");

      await expect(title?.textContent?.trim()).toBe(args.title);
    });
  }}
/>

<Story
  name="Information"
  args={{
    type: "info",
    title: "Titre du bandeau d'information importante",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
    dismissible: true,
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-notice");
    const { type, linkLabel } = args as unknown as { type?: string; linkLabel?: string };

    await step("Le bandeau a la classe de type correspondante", async () => {
      const notice = el;

      await expect(notice?.classList.contains(`fr-notice--${type ?? "info"}`)).toBe(true);
    });

    await step("Le lien est présent", async () => {
      const link = el?.querySelector(".fr-notice__link");

      await expect(link?.textContent?.trim()).toBe(linkLabel);
    });
  }}
/>

<Story
  name="Avertissement"
  args={{
    type: "warning",
    title: "Titre du bandeau d'avertissement",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
    dismissible: true,
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-notice");
    const type = (args as unknown as { type?: string }).type ?? "info";

    await step("Le bandeau a la classe de type correspondante", async () => {
      const notice = el;

      await expect(notice?.classList.contains(`fr-notice--${type}`)).toBe(true);
    });

    await step("Le bouton de fermeture est présent", async () => {
      const closeBtn = el?.querySelector("button.fr-btn--close");

      await expect(closeBtn).toBeTruthy();
    });

    await step("Le bandeau disparaît après clic sur le bouton de fermeture", async () => {
      const closeBtn = el?.querySelector("button.fr-btn--close") as HTMLElement;

      await userEvent.click(closeBtn);

      const notice = canvasElement.querySelector(".fr-notice");

      await expect(notice).toBeNull();
    });
  }}
/>

<Story
  name="Alerte"
  args={{
    type: "alert",
    title: "Titre du bandeau d'alerte",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
    dismissible: true,
  }}
/>

<Story
  name="Météo orange"
  args={{
    type: "weather-orange",
    title: "Vigilance météo orange",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
  }}
/>

<Story
  name="Météo rouge"
  args={{
    type: "weather-red",
    title: "Vigilance météo rouge",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
    dismissible: true,
  }}
/>

<Story
  name="Météo violet"
  args={{
    type: "weather-purple",
    title: "Vigilance météo violette",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
    dismissible: true,
  }}
/>

<Story
  name="Attaque"
  args={{
    type: "attack",
    title: "Attentat en cours",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
    dismissible: true,
  }}
/>

<Story
  name="Témoin"
  args={{
    type: "witness",
    title: "Appel à témoins",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
    dismissible: true,
  }}
/>

<Story
  name="Cyberattaque"
  args={{
    type: "cyberattack",
    title: "Cyber-attaque",
    desc: "Texte de description lorem ipsum sit consectetur adipiscing elit.",
    hasLink: true,
    blank: true,
    dismissible: true,
  }}
/>
