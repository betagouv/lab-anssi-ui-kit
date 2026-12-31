import { beforeEach, describe, expect, test } from "vitest";
import "../../src/webcomponents/DsfrDropdown.webc.svelte";

const attendsLeRendu = () => new Promise((resolve) => requestAnimationFrame(resolve));

describe("Le dropdown DSFR", () => {
  let dropdown: HTMLElement;

  const declencheur = () =>
    dropdown.shadowRoot!.querySelector<HTMLButtonElement>('[aria-controls="collapse-test"]')!;
  const entree = (label: string) =>
    [...dropdown.shadowRoot!.querySelectorAll<HTMLButtonElement>(".fr-dropdown__item button")].find(
      (bouton) => bouton.textContent?.trim() === label,
    )!;

  const ouvreLeMenu = async () => {
    declencheur().click();
    await attendsLeRendu();
  };

  beforeEach(async () => {
    document.body.innerHTML = "";
    dropdown = document.createElement("dsfr-dropdown");
    dropdown.setAttribute("collapse-id", "collapse-test");
    dropdown.setAttribute("button-title", "Autres actions");
    dropdown.setAttribute("content-type", "buttons");
    (dropdown as HTMLElement & { items: unknown[] }).items = [{ label: "Exporter" }];
    document.body.appendChild(dropdown);
    await attendsLeRendu();
  });

  test("se ferme quand on choisit une entrée", async () => {
    await ouvreLeMenu();

    entree("Exporter").click();
    await attendsLeRendu();

    expect(declencheur().getAttribute("aria-expanded")).toBe("false");
  });

  test("rend le focus au bouton déclencheur avant de signaler l'entrée choisie", async () => {
    await ouvreLeMenu();
    entree("Exporter").focus();
    let elementFocaliseAuSignalement: Element | null = null;
    dropdown.addEventListener("itemclicked", () => {
      elementFocaliseAuSignalement = dropdown.shadowRoot!.activeElement;
    });

    entree("Exporter").click();

    expect(elementFocaliseAuSignalement).toBe(declencheur());
  });

  const appuieSurEchap = (cible: HTMLElement) => {
    const evenement = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      composed: true,
    });
    cible.dispatchEvent(evenement);
    return evenement;
  };

  test("se ferme avec Échap et rend le focus au bouton déclencheur", async () => {
    await ouvreLeMenu();
    entree("Exporter").focus();

    appuieSurEchap(entree("Exporter"));
    await attendsLeRendu();

    expect(declencheur().getAttribute("aria-expanded")).toBe("false");
    expect(dropdown.shadowRoot!.activeElement).toBe(declencheur());
  });

  test("ne laisse pas remonter Échap quand il ferme le menu", async () => {
    await ouvreLeMenu();
    let echapRemonte = false;
    document.addEventListener("keydown", () => (echapRemonte = true), { once: true });

    appuieSurEchap(entree("Exporter"));

    expect(echapRemonte).toBe(false);
  });

  test("laisse remonter Échap quand le menu est fermé", () => {
    let echapRemonte = false;
    document.addEventListener("keydown", () => (echapRemonte = true), { once: true });

    appuieSurEchap(declencheur());

    expect(echapRemonte).toBe(true);
  });
});
