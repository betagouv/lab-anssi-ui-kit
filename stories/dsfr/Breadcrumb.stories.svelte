<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    breadcrumbArgTypes,
    breadcrumbArgs,
  } from "@gouvfr/dsfr/src/dsfr/component/breadcrumb/template/stories/breadcrumb-arg-types.js";

  import DsfrBreadcrumb from "$lib/dsfr/DsfrBreadcrumb.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Breadcrumb",
    component: DsfrBreadcrumb,
    argTypes: breadcrumbArgTypes,
    args: {
      ...breadcrumbArgs,
      buttonAriaLabel: "vous êtes ici :",
      buttonLabel: "Voir le fil d'Ariane",
    },
    parameters: {
      backgrounds: {
        options: {
          blueFranceLab: { name: "Blue France Lab", value: "#000091" },
        },
      },
      docs: {
        description: {
          component:
            "Le fil d’Ariane est un système de navigation secondaire qui permet à l’utilisateur de se situer sur le site qu’il consulte.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/fil-d-ariane)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-breadcrumb"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrBreadcrumb>;
</script>

{#snippet template(args: Args)}
  <DsfrBreadcrumb
    id={args.id}
    segments={args.segments}
    buttonAriaLabel={args.buttonAriaLabel}
    buttonLabel={args.buttonLabel}
    inverse={args.inverse || undefined}
    markup={args.markup}
    hasMarginVariant={args.hasMarginVariant || undefined}
  ></DsfrBreadcrumb>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-breadcrumb");

    await step("Le fil d'Ariane est rendu avec le rôle navigation", async () => {
      await expect(el).toBeTruthy();
      await expect(el?.getAttribute("role")).toBe("navigation");
    });

    await step("La liste contient le bon nombre de segments avec les bons labels", async () => {
      const segments = (args as unknown as { segments: { label: string }[] }).segments ?? [];
      const items = el?.querySelectorAll("ol.fr-breadcrumb__list li");

      await expect(items?.length).toBe(segments.length);

      const links = el?.querySelectorAll(".fr-breadcrumb__link");

      for (let i = 0; i < segments.length; i++) {
        await expect(links?.[i]?.textContent?.trim()).toBe(segments[i].label);
      }
    });

    await step("Le dernier segment a aria-current='page'", async () => {
      const links = el?.querySelectorAll(".fr-breadcrumb__link");
      const lastLink = links?.[links.length - 1];

      await expect(lastLink?.getAttribute("aria-current")).toBe("page");
    });

    await step("Cliquer sur le bouton ouvre le collapse", async () => {
      const button = el?.querySelector("button.fr-breadcrumb__button") as HTMLElement;
      await expect(button).toBeTruthy();
      await expect(button?.getAttribute("aria-expanded")).toBe("false");

      await userEvent.click(button);
      await expect(button?.getAttribute("aria-expanded")).toBe("true");

      const collapse = el?.querySelector(".fr-collapse");
      await expect(collapse?.classList.contains("fr-collapse--expanded")).toBe(true);
    });
  }}
/>

<Story
  name="Inverse"
  args={{ inverse: true }}
  globals={{
    backgrounds: { value: "blueFranceLab" },
  }}
/>
