<svelte:options
  customElement={{
    props: {
      id: { attribute: "id", type: "String" },
      caption: { attribute: "caption", type: "String" },
      captionDetail: { attribute: "caption-detail", type: "String" },
      noCaption: { attribute: "no-caption", type: "Boolean" },
      captionBottom: { attribute: "caption-bottom", type: "Boolean" },
      bordered: { attribute: "bordered", type: "Boolean" },
      noScroll: { attribute: "no-scroll", type: "Boolean" },
      multiline: { attribute: "multiline", type: "Boolean" },
      layoutFixed: { attribute: "layout-fixed", type: "Boolean" },
      size: { attribute: "size", type: "String" },
      fixedFirstCellHead: { attribute: "fixed-first-cell-head", type: "Boolean" },
      hasHeader: { attribute: "has-header", type: "Boolean" },
      hasHeaderSegmented: { attribute: "has-header-segmented", type: "Boolean" },
      hasHeaderSearch: { attribute: "has-header-search", type: "Boolean" },
      hasHeaderDetails: { attribute: "has-header-details", type: "Boolean" },
      headerDetails: { attribute: "header-details", type: "String" },
      hasHeaderButtons: { attribute: "has-header-buttons", type: "Boolean" },
      hasFooter: { attribute: "has-footer", type: "Boolean" },
      hasFooterSelect: { attribute: "has-footer-select", type: "Boolean" },
      hasFooterPagination: { attribute: "has-footer-pagination", type: "Boolean" },
      hasFooterButtons: { attribute: "has-footer-buttons", type: "Boolean" },
      table: { attribute: "table", type: "Object" },
      columns: { attribute: "columns", type: "Array" },
      rows: { attribute: "rows", type: "Array" },
      itemsPerPage: { attribute: "items-per-page", type: "Array" },
      totalRows: { attribute: "total-rows", type: "Number" },
      rich: { attribute: "rich", type: "Boolean" },
      selectable: { attribute: "selectable", type: "Boolean" },
      selectAll: { attribute: "select-all", type: "Boolean" },
      rowKey: { attribute: "row-key", type: "String" },
      selectedRowKeys: { attribute: "selected-row-keys", type: "Array" },
      disabledRowKeys: { attribute: "disabled-row-keys", type: "Array" },
    },
    extend: avecEnregistrementIdempotent("dsfr-table"),
  }}
/>

<script lang="ts">
  import DsfrTable from "$lib/dsfr/DsfrTable.svelte";
  import { avecEnregistrementIdempotent, setThemeable } from "$lib/utilitaires";

  const host = $host();
  setThemeable(host);
  const { ...props } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-useless-children-snippet -- required for CE slot projection -->
<DsfrTable
  {...props}
  onrowsperpagechanged={(value) =>
    host.dispatchEvent(new CustomEvent("rowsperpagechanged", { detail: value, bubbles: true }))}
  onpagechanged={(page) =>
    host.dispatchEvent(new CustomEvent("pagechanged", { detail: page, bubbles: true }))}
  onselectionchanged={(keys, rows) =>
    host.dispatchEvent(
      new CustomEvent("selectionchanged", { detail: { keys, rows }, bubbles: true }),
    )}
>
  <slot />
  <slot name="headersegmented" slot="headersegmented" />
  <slot name="headersearch" slot="headersearch" />
  <slot name="headerbuttons" slot="headerbuttons" />
  <slot name="tableheader" slot="tableheader" />
  <slot name="empty" slot="empty" />
  <slot name="footerselect" slot="footerselect" />
  <slot name="footerpagination" slot="footerpagination" />
  <slot name="footerbuttons" slot="footerbuttons" />
</DsfrTable>

<style lang="scss">
  @use "src/lib/styles/mixins-dsfr.scss" as *;

  @include set-shadow-host();
</style>
