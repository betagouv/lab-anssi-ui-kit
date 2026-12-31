<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      collapseId: { attribute: "collapse-id", type: "String" },
      buttonId: { attribute: "button-id", type: "String" },
      buttonLabel: { attribute: "button-label", type: "String" },
      buttonKind: { attribute: "button-kind", type: "String" },
      buttonIcon: { attribute: "button-icon", type: "String" },
      align: { attribute: "align", type: "String" },
      userName: { attribute: "user-name", type: "String" },
      userEmail: { attribute: "user-email", type: "String" },
      links: { attribute: "links", type: "Object" },
      disabled: { attribute: "disabled", type: "Boolean" },
      hasLogout: { attribute: "has-logout", type: "Boolean" },
      logoutLabel: { attribute: "logout-label", type: "String" },
    },
    extend: avecEnregistrementIdempotent("dsfr-user", withIconsStyleSheet),
  }}
/>

<script lang="ts">
  import DsfrUser from "$lib/dsfr/DsfrUser.svelte";
  import { avecEnregistrementIdempotent, withIconsStyleSheet } from "$lib/utilitaires";

  const host = $host();

  const { ...props } = $props();
</script>

<DsfrUser
  {...props}
  onlogout={() => host.dispatchEvent(new CustomEvent("logout", { bubbles: true, composed: true }))}
  onlinkclicked={(detail) =>
    host.dispatchEvent(new CustomEvent("linkclicked", { detail, bubbles: true, composed: true }))}
>
  <slot name="logout" slot="logout" />
</DsfrUser>
