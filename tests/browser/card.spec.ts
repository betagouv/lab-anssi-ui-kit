import { mount, tick, unmount } from "svelte";
import { expect, test, vi } from "vitest";
import DsfrCard from "$lib/dsfr/DsfrCard.svelte";
import "../../src/webcomponents/DsfrCard.webc.svelte";
import CarteAvecSnippets from "./CarteAvecSnippets.svelte";

test("rend les snippets facultatifs et conserve le repli de l’image", async () => {
  const cible = document.createElement("div");
  document.body.appendChild(cible);
  const composant = mount(CarteAvecSnippets, { target: cible });

  try {
    await tick();
    const [carte, carteTags] = cible.querySelectorAll(".fr-card");
    const titre = carte.querySelector<HTMLButtonElement>(".fr-card__title button")!;
    const changement = [...cible.querySelectorAll("button")].find(
      (bouton) => bouton.textContent === "Changer l’image",
    )!;
    expect(titre.textContent?.trim()).toBe("Titre personnalisé");
    expect(carte.querySelector(".fr-card__start")?.textContent).toContain("Badge de contenu");
    expect(carteTags.querySelector(".fr-card__start")?.textContent).toContain("Tag de contenu");
    expect(carte.querySelector(".fr-card__end")?.textContent).toContain("Contenu complémentaire");
    expect(carte.querySelector(".fr-card__footer")?.textContent).toContain("Action secondaire");
    expect(carte.querySelector(".fr-card__footer a")?.textContent).toBe("Lien complémentaire");
    const badges = carte.querySelector(".fr-card__header-badges")!;
    expect(badges.textContent).toContain("Badge d’en-tête");
    expect(getComputedStyle(badges).position).toBe("absolute");
    expect(carte.querySelector(".fr-card__img img")?.getAttribute("alt")).toBe("Image de repli");

    changement.click();
    await tick();
    expect(carte.querySelector(".fr-card__img")?.textContent).toContain("Image personnalisée");
    expect(carte.querySelector(".fr-card__img img")).toBeNull();
    changement.click();
    await tick();
    expect(carte.querySelector(".fr-card__img img")?.getAttribute("alt")).toBe("Image de repli");

    titre.click();
    await tick();
    expect(cible.querySelector('[data-testid="clics"]')?.textContent).toBe("1");
  } finally {
    await unmount(composant);
    cible.remove();
  }
});

test("conserve les slots historiques du Web Component", async () => {
  const carte = document.createElement("dsfr-card");
  carte.setAttribute("title", "Titre historique");
  carte.setAttribute("has-badge", "");
  carte.setAttribute("has-header-badge", "");
  carte.setAttribute("has-detail-end", "");
  carte.innerHTML =
    '<div slot="image">Image historique</div><div slot="headerbadges">En-tête</div><div slot="badgesgroup">Badge</div><div slot="contentend">Détail</div>';
  document.body.appendChild(carte);

  try {
    await vi.waitFor(() =>
      expect(carte.shadowRoot?.querySelector(".fr-card__title")?.textContent?.trim()).toBe(
        "Titre historique",
      ),
    );
    for (const nom of ["image", "headerbadges", "badgesgroup", "contentend"]) {
      expect(
        carte.shadowRoot
          ?.querySelector<HTMLSlotElement>('slot[name="' + nom + '"]')
          ?.assignedElements(),
      ).toHaveLength(1);
    }
  } finally {
    carte.remove();
  }
});

test("ne déclenche pas l’action d’une carte lien désactivée", async () => {
  const cible = document.createElement("div");
  document.body.appendChild(cible);
  const clic = vi.fn();
  const composant = mount(DsfrCard, {
    target: cible,
    props: { title: "Carte désactivée", href: "/document", disabled: true, onclick: clic },
  });

  try {
    cible.querySelector("a")!.click();
    expect(clic).not.toHaveBeenCalled();
  } finally {
    await unmount(composant);
    cible.remove();
  }
});
