<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { type ComponentProps } from "svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  import {
    shareArgTypes,
    shareArgs,
  } from "@gouvfr/dsfr/src/dsfr/component/share/template/stories/share-arg-types.js";

  import DsfrShare from "$lib/dsfr/DsfrShare.svelte";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Share",
    component: DsfrShare,
    argTypes: {
      ...shareArgTypes,
      hasText: {
        control: { type: "boolean" },
        description: "Affiche le slot text avec du contenu personnalisé",
        if: { arg: "disabled", eq: true },
      },
      slotText: {
        name: "text",
        description: "Contenu personnalisé du texte informatif.",
        control: false,
        table: { category: "Slots" },
      },
    },
    args: shareArgs,
    parameters: {
      docs: {
        description: {
          component: "Le composant de partage.",
        },
        source: {
          transform: webComponentSourceCode("dsfr-share"),
        },
      },
    },
  });

  type Args = ComponentProps<DsfrShare>;
</script>

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-share");
    const buttonsData = (args as unknown as { buttons: { type: string }[] }).buttons ?? [];

    await step("Le titre est affiché", async () => {
      const title = el?.querySelector(".fr-share__title");
      await expect(title?.textContent?.trim()).toBe(args.title);
    });

    await step("Les boutons de partage correspondent aux données", async () => {
      const buttons = el?.querySelectorAll(".fr-btns-group li");
      await expect(buttons?.length).toBe(buttonsData.length);
    });
  }}
>
  {#snippet template(args: Args)}
    <DsfrShare title={args.title} buttons={args.buttons} />
  {/snippet}
</Story>

<Story
  name="Désactivé"
  args={{
    disabled: true,
    hasText: true,
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-share");
    const buttonsData = (args as unknown as { buttons: { type: string }[] }).buttons ?? [];
    const socialTypes = [
      "facebook",
      "twitter-x",
      "twitter",
      "bluesky",
      "threads",
      "linkedin",
      "mastodon",
    ];
    const socialCount = buttonsData.filter((b) => socialTypes.includes(b.type)).length;

    await step("Le texte informatif est affiché", async () => {
      const text = el?.querySelector(".fr-share__text");
      await expect(text?.textContent?.trim()).toBeTruthy();
    });

    await step("Les boutons sociaux sont désactivés", async () => {
      const disabledLinks = el?.querySelectorAll("a[aria-disabled='true']");
      await expect(disabledLinks?.length).toBe(socialCount);
    });
  }}
>
  {#snippet template(args: Args)}
    <DsfrShare
      title={args.title}
      buttons={args.buttons}
      disabled={args.disabled || undefined}
      text={args.text}
    >
      <span slot="text"> Veuillez autoriser le dépôt de cookies pour partager. </span>
    </DsfrShare>
  {/snippet}
</Story>
