import { mount, tick, unmount } from "svelte";
import { expect, test, vi } from "vitest";
import DsfrTag from "$lib/dsfr/DsfrTag.svelte";
import TagSelectionnable from "./TagSelectionnable.svelte";
import "../../src/webcomponents/DsfrTag.webc.svelte";

test("transmet les événements au lien du tag Svelte", async () => {
  const cible = document.createElement("div");
  document.body.appendChild(cible);
  const clic = vi.fn((event: MouseEvent) => event.preventDefault());
  const clavier = vi.fn();
  const composant = mount(DsfrTag, {
    target: cible,
    props: {
      type: "clickable",
      label: "Modifier",
      href: "#",
      onclick: clic,
      onkeydown: clavier,
    },
  });

  try {
    const lien = cible.querySelector("a")!;
    lien.click();
    expect(clic).toHaveBeenCalledOnce();
    lien.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    expect(clavier).toHaveBeenCalledOnce();
  } finally {
    await unmount(composant);
    cible.remove();
  }
});

test("lie l’état du tag sélectionnable et réagit à une réinitialisation", async () => {
  const cible = document.createElement("div");
  document.body.appendChild(cible);
  const composant = mount(TagSelectionnable, { target: cible });

  try {
    const [tag, reinitialisation] = cible.querySelectorAll("button");
    const etat = cible.querySelector("p")!;
    tag.click();
    await tick();
    expect(tag.getAttribute("aria-pressed")).toBe("true");
    expect(etat.textContent).toBe("Sélectionné");
    reinitialisation.click();
    await tick();
    expect(tag.getAttribute("aria-pressed")).toBe("false");
    expect(etat.textContent).toBe("Non sélectionné");
    tag.click();
    await tick();
    tag.click();
    await tick();
    expect(etat.textContent).toBe("Non sélectionné");
  } finally {
    await unmount(composant);
    cible.remove();
  }
});

test("conserve les événements selected et unselected du Web Component", async () => {
  const tag = document.createElement("dsfr-tag");
  tag.setAttribute("type", "pressable");
  tag.setAttribute("label", "Filtre");
  const selection = vi.fn();
  const deselection = vi.fn();
  tag.addEventListener("selected", selection);
  tag.addEventListener("unselected", deselection);
  document.body.appendChild(tag);

  try {
    await expect.poll(() => tag.shadowRoot?.querySelector("button")).toBeTruthy();
    const bouton = tag.shadowRoot!.querySelector("button")!;
    bouton.click();
    await tick();
    expect(bouton.getAttribute("aria-pressed")).toBe("true");
    expect(selection).toHaveBeenCalledOnce();
    bouton.click();
    await tick();
    expect(bouton.getAttribute("aria-pressed")).toBe("false");
    expect(deselection).toHaveBeenCalledOnce();
  } finally {
    tag.remove();
    await tick();
  }
});
