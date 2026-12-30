<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, fn, userEvent, waitFor } from "storybook/test";
  import { type ComponentProps } from "svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  import {
    modalArgs,
    modalArgTypes,
  } from "@gouvfr/dsfr/src/dsfr/component/modal/template/stories/modal-arg-types.js";

  import DsfrModal from "$lib/dsfr/DsfrModal.svelte";

  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";
  import DsfrButtonsGroup from "$lib/dsfr/DsfrButtonsGroup.svelte";

  const body = `<p>Lorem ipsum dolor sit amet, consectetur adipiscing, incididunt, ut labore et dolore magna aliqua. Vitae sapien pellentesque habitant morbi tristique senectus et. Diam maecenas sed enim ut. Accumsan lacus vel facilisis volutpat est. Ut aliquam purus sit amet luctus. Lorem ipsum dolor sit amet consectetur adipiscing elit ut.</p>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing, incididunt, ut labore et dolore magna aliqua. Vitae sapien pellentesque habitant morbi tristique senectus et. Diam maecenas sed enim ut. Accumsan lacus vel facilisis volutpat est. Ut aliquam purus sit amet luctus. Lorem ipsum dolor sit amet consectetur adipiscing elit ut.</p>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing, incididunt, ut labore et dolore magna aliqua. Vitae sapien pellentesque habitant morbi tristique senectus et. Diam maecenas sed enim ut. Accumsan lacus vel facilisis volutpat est. Ut aliquam purus sit amet luctus. Lorem ipsum dolor sit amet consectetur adipiscing elit ut.</p>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing, incididunt, ut labore et dolore magna aliqua. Vitae sapien pellentesque habitant morbi tristique senectus et. Diam maecenas sed enim ut. Accumsan lacus vel facilisis volutpat est. Ut aliquam purus sit amet luctus. Lorem ipsum dolor sit amet consectetur adipiscing elit ut.</p>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing, incididunt, ut labore et dolore magna aliqua. Vitae sapien pellentesque habitant morbi tristique senectus et. Diam maecenas sed enim ut. Accumsan lacus vel facilisis volutpat est. Ut aliquam purus sit amet luctus. Lorem ipsum dolor sit amet consectetur adipiscing elit ut.</p>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing, incididunt, ut labore et dolore magna aliqua. Vitae sapien pellentesque habitant morbi tristique senectus et. Diam maecenas sed enim ut. Accumsan lacus vel facilisis volutpat est. Ut aliquam purus sit amet luctus. Lorem ipsum dolor sit amet consectetur adipiscing elit ut.</p>`;

  const { Story } = defineMeta({
    title: "Composants/DSFR/Modal",
    component: DsfrModal,
    argTypes: {
      ...modalArgTypes,
      onopen: {
        description: "Déclenché lors de l'ouverture de la modale.",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<void>" },
        },
        control: false,
      },
      onclose: {
        description: "Déclenché lors de la fermeture de la modale.",
        table: {
          category: "Événements",
          type: { summary: "CustomEvent<void>" },
        },
        control: false,
      },
      slotDefault: {
        name: "default",
        description: "Contenu principal de la modale",
        control: false,
        table: { category: "Slots" },
      },
      slotFooter: {
        name: "footer",
        description: "Contenu du footer",
        control: false,
        table: { category: "Slots" },
      },
    },
    args: {
      ...modalArgs,
      concealingBackdrop: true,
    },
    parameters: {
      actions: { handles: ["open", "close"] },
      docs: {
        description: {
          component:
            "La modale permet de concentrer l’attention de l’utilisateur exclusivement sur une tâche ou un élément d’information, sans perdre le contexte de la page en cours. Ce composant nécessite une action de l’utilisateur afin d’être fermée.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/modale)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-modal"),
        },
      },
    },
    render: template,
  });

  let openModals: Record<string, boolean> = $state({});
  const buttons = [
    {
      label: "Libellé du bouton 1",
      kind: "primary",
    },
    {
      label: "Libellé du bouton 2",
      kind: "secondary",
    },
  ];

  type Args = ComponentProps<DsfrModal>;
</script>

{#snippet template(args: Args)}
  <div class="story-container">
    <DsfrButton
      class="fr-btn"
      onclick={() => (openModals[args.id] = true)}
      label="Ouvrir la modale"
    />

    <dsfr-modal
      id={args.id}
      title={args.title}
      icon={args.icon}
      size={args.size}
      top={args.top || undefined}
      concealing-backdrop={args.concealingBackdrop}
      footer={args.footer || undefined}
      opened={openModals[args.id] || undefined}
      onclose={() => (openModals[args.id] = false)}
    >
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html body}

      {#if args.footer}
        {#if args.footerType === "buttonsgroup"}
          <div slot="footer">
            <DsfrButtonsGroup {buttons} size="md" inline="lg" align="center" />
          </div>
        {/if}

        {#if args.footerType === "button"}
          <div slot="footer">
            <DsfrButton label="Bouton simple" />
          </div>
        {/if}
      {/if}
    </dsfr-modal>
  </div>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ canvasElement, step }) => {
    const modal = canvasElement.querySelector("dsfr-modal")!;

    await step("Le clic sur le bouton ouvre la modale et émet l'événement open", async () => {
      const openHandler = fn();
      modal.addEventListener("open", openHandler);

      const openButton = canvasElement.querySelector<HTMLButtonElement>(
        ".story-container > button.fr-btn",
      )!;

      await userEvent.click(openButton);

      await waitFor(() => {
        const dialog = modal?.shadowRoot?.querySelector(".fr-modal");
        expect(dialog?.classList.contains("fr-modal--opened")).toBe(true);
      });
      await expect(openHandler).toHaveBeenCalledOnce();

      modal.removeEventListener("open", openHandler);
    });

    await step("Le titre de la modale est affiché", async () => {
      const title = modal?.shadowRoot?.querySelector(".fr-modal__title");

      await expect(title?.textContent?.trim()).toBeTruthy();
    });

    await step(
      "Le clic sur le bouton fermer ferme la modale et émet l'événement close",
      async () => {
        const closeHandler = fn();
        modal.addEventListener("close", closeHandler);

        const closeButton = modal.shadowRoot?.querySelector<HTMLButtonElement>(".fr-btn--close");

        await userEvent.click(closeButton);

        await waitFor(() => {
          const dialog = modal?.shadowRoot?.querySelector(".fr-modal");
          expect(dialog?.classList.contains("fr-modal--opened")).toBe(false);
        });
        await expect(closeHandler).toHaveBeenCalledOnce();

        modal.removeEventListener("close", closeHandler);
      },
    );
  }}
/>

<Story name="Size SM" args={{ id: "modal-sm", size: "sm" }} />

<Story name="Size MD" args={{ id: "modal-md", size: "md" }} />

<Story name="Size LG" args={{ id: "modal-lg", size: "lg" }} />

<Story
  name="Pied de page"
  args={{
    id: "modal-footer",
    size: "md",
    icon: "info-line",
    footer: true,
    footerType: "buttonsgroup",
  }}
  play={async ({ args, canvasElement, step }) => {
    if (args.footerType !== "buttonsgroup") return;

    const openButton = canvasElement.querySelector<HTMLButtonElement>(
      ".story-container > button.fr-btn",
    );
    const modal = canvasElement.querySelector("dsfr-modal");
    if (!openButton || !modal) return;

    await userEvent.click(openButton);

    await step("Les boutons d'action du pied de page sont présents", async () => {
      const buttonsGroup = modal.querySelector("[slot='footer']");
      const actionButtons = buttonsGroup?.querySelectorAll("button");

      await expect(actionButtons?.length).toBeGreaterThanOrEqual(2);
    });

    await step("Le bouton de fermeture est présent", async () => {
      const closeButton = modal.shadowRoot?.querySelector(".fr-btn--close");

      await expect(closeButton).toBeTruthy();
    });
  }}
/>

<style>
  .story-container {
    min-height: 30rem;
  }
</style>
