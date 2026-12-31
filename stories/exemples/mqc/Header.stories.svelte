<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import {
    headerArgTypes,
    headerArgs,
  } from "@gouvfr/dsfr/src/dsfr/component/header/template/stories/header-arg-types";

  import DsfrHeader from "$lib/dsfr/DsfrHeader.svelte";
  import DsfrBadge from "$lib/dsfr/DsfrBadge.svelte";

  const { Story } = defineMeta({
    title: "Exemples/LAB - MQC",
    component: DsfrHeader,
    argTypes: headerArgTypes,
    args: headerArgs,
    tags: ["!autodocs", "!test"],
  });
</script>

<Story name="Header MQC">
  {#snippet template()}
    <DsfrHeader
      brandService="MesQuestionsCyber"
      hasBrandTagline
      brandTagline="Innovation ANSSI"
      brandLinkHref="https://cyber.gouv.fr/"
      hasBrandOperator
      brandOperatorSrc="https://cyber.gouv.fr/themes/open_theme/logo.svg"
      brandOperatorStyle="width: 66px"
    >
      <DsfrBadge label="Bêta" accent="green-emeraude" type="accent" slot="headerbadge" />
    </DsfrHeader>
  {/snippet}
</Story>
