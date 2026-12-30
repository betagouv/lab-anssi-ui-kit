<script module lang="ts">
  import { expect } from "storybook/test";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import ResumePssi from "$lib/composants/ResumePssi.svelte";

  const { Story } = defineMeta({
    title: "Composants/Lab ANSSI/Legacy/ResumePssi",
    component: ResumePssi,
    args: {
      nomService: "MonService",
    },
    argTypes: {
      nomService: { control: "text", description: "Le nom du service" },
    },
    render: template,
  });

  type Args = ComponentProps<ResumePssi>;
</script>

{#snippet template(args: Args)}
  <ResumePssi nomService={args.nomService}></ResumePssi>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector("p");

    await step("Le composant est rendu", async () => {
      await expect(el).toBeTruthy();
    });

    await step("Le composant contient du contenu textuel", async () => {
      await expect(el?.textContent?.trim().length).toBeGreaterThan(0);
    });
  }}
/>
