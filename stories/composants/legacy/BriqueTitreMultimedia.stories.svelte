<script module lang="ts">
  import { expect } from "storybook/test";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { type ComponentProps } from "svelte";

  import BriqueTitreMultimedia from "$lib/composants/vitrines-produits/briques/BriqueTitreMultimedia.svelte";

  import { genereImageDePlaceholder } from "../../utilitaires/generateurImagesPlaceholders.js";

  const source =
    "https://monservicesecurise-ressources.cellar-c2.services.clever-cloud.com/Video_MonServiceSecurise_Thumbnail.mp4";
  const sousTitres =
    "https://monservicesecurise-ressources.cellar-c2.services.clever-cloud.com/Nouvelle_doctrine_homologation.vtt";
  const couverture = genereImageDePlaceholder(792, 446, "Vidéo d'exemple");

  const { Story } = defineMeta({
    title: "Composants/Lab ANSSI/Legacy/Brique Titre Multimedia",
    component: BriqueTitreMultimedia,
    tags: ["Avec slots"],
    args: {
      titre: "Titre pour MSS",
      multimedia: { source, sourcesoustitres: sousTitres, imagedecouverture: couverture },
    },
    argTypes: {
      titre: {
        control: "text",
        description: "Titre affiché au-dessus du contenu multimédia",
      },
      multimedia: {
        control: "object",
        description: "Vidéo avec source, sous-titres et image de couverture",
        table: {
          type: {
            summary: "{ source: string, sourcesoustitres?: string, imagedecouverture?: string }",
          },
        },
      },
    },
  });

  type Args = ComponentProps<BriqueTitreMultimedia>;
</script>

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const typedArgs = args as Record<string, unknown>;
    const multimediaArgs = typedArgs.multimedia as { source: string };

    await step("Le titre est affiché", async () => {
      const h2 = canvasElement.querySelector("h2");

      await expect(h2?.textContent).toBe(typedArgs.titre);
    });

    await step("Le lecteur vidéo est présent avec la bonne source", async () => {
      const video = canvasElement.querySelector("video") as HTMLVideoElement | null;

      await expect(video).toBeTruthy();
      await expect(video?.src).toContain(multimediaArgs.source);
    });
  }}
/>

<Story name="Avec usage du slot titre">
  {#snippet template(args: Args)}
    <BriqueTitreMultimedia multimedia={args.multimedia}>
      <h2 slot="titre">Titre pour MSS (passé via slot)</h2>
    </BriqueTitreMultimedia>
  {/snippet}
</Story>
