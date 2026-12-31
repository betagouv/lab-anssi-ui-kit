const CUSTOM_ELEMENT_RE = /<svelte:options\s[^>]*customElement/;

export function dynamicCompileOptions({ code }: { code: string }) {
  return { customElement: CUSTOM_ELEMENT_RE.test(code) };
}
