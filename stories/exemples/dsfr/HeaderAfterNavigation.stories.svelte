<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import DsfrHeader from "$lib/dsfr/DsfrHeader.svelte";
  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";

  import webComponentSourceCode from "../../utilitaires/webComponentSource.js";

  const navigationItems = [
    { id: "nav-01", type: "link" as const, label: "Accueil", href: "#" },
    { id: "nav-02", type: "link" as const, label: "Services", href: "#" },
    { id: "nav-03", type: "link" as const, label: "Contact", href: "#" },
  ];

  const { Story } = defineMeta({
    title: "Exemples/DSFR",
    component: DsfrHeader,
    args: {
      brandLogoTitle: "République<br>Française",
      brandService: "Mon Service",
      hasBrandTagline: true,
      brandTagline: "Baseline du service",
      brandLinkHref: "#",
      hasNavigation: true,
      navigationId: "header-nav",
      navigationAriaLabel: "Menu principal",
      navigationItems,
      menuId: "menu-btn",
      menuModalId: "menu-modal",
    },
    parameters: {
      docs: {
        source: {
          transform: webComponentSourceCode("dsfr-header"),
        },
      },
    },
    tags: ["!autodocs", "!test"],
    render: template,
  });

  type Args = ComponentProps<DsfrHeader>;
</script>

{#snippet template(args: Args)}
  <DsfrHeader
    brandLogoTitle={args.brandLogoTitle}
    brandService={args.brandService}
    hasBrandTagline={args.hasBrandTagline}
    brandTagline={args.brandTagline}
    brandLinkHref={args.brandLinkHref}
    hasNavigation={args.hasNavigation}
    hasSlotAfterNavigation={args.hasSlotAfterNavigation}
    navigationId={args.navigationId}
    navigationAriaLabel={args.navigationAriaLabel}
    navigationItems={args.navigationItems}
    menuId={args.menuId}
    menuModalId={args.menuModalId}
  >
    {#if args.hasSlotAfterNavigation}
      <DsfrButton slot="afternavigation" label="Se connecter" icon="account-circle-line">
        Se connecter
      </DsfrButton>
    {/if}
  </DsfrHeader>
{/snippet}

<Story
  name="Header - Avec slot after navigation"
  args={{ hasSlotAfterNavigation: true }}
  play={async ({ canvasElement, step }) => {
    await step("La navigation est présente", async () => {
      const nav = canvasElement.querySelector("nav");
      await expect(nav).toBeTruthy();
    });

    await step("Le conteneur afternavigation est présent dans la navigation", async () => {
      const afterNavItem = canvasElement.querySelector(".fr-nav__item--last");
      await expect(afterNavItem).toBeTruthy();

      const container = afterNavItem?.querySelector(".last-nav-item-container");
      await expect(container).toBeTruthy();
    });

    await step("Le bouton Se connecter est dans le conteneur", async () => {
      const container = canvasElement.querySelector(".fr-nav__item--last .last-nav-item-container");
      const button = container?.querySelector(".fr-btn");
      await expect(button).toBeTruthy();
      await expect(button!.textContent?.trim()).toContain("Se connecter");
    });
  }}
/>
