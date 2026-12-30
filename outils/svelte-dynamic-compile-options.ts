const CUSTOM_ELEMENT_RE = /<svelte:options\s[^>]*customElement/;

export function dynamicCompileOptions({ code }: { code: string }) {
  if (!CUSTOM_ELEMENT_RE.test(code)) {
    return { customElement: false };
  }
}
