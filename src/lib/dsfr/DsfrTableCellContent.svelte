<script lang="ts">
  import type { Snippet } from "svelte";

  type Row = Record<string, unknown>;

  let {
    contentSnippet,
    row,
    rowIndex,
  }: {
    contentSnippet: Snippet<[row: Row, rowIndex: number]>;
    row: Row;
    rowIndex: number;
  } = $props();
</script>

{@render contentSnippet(row, rowIndex)}
