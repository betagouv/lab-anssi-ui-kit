import { beforeEach, describe, expect, test } from "vitest";
import "../../src/webcomponents/DsfrCallout.webc.svelte";
import "../../src/webcomponents/DsfrAlert.webc.svelte";

const attendsLeRendu = () => new Promise((resolve) => requestAnimationFrame(resolve));

const creeLeComposant = async (balise: string, attributs: Record<string, string>) => {
  const element = document.createElement(balise);
  Object.entries(attributs).forEach(([nom, valeur]) => element.setAttribute(nom, valeur));
  document.body.appendChild(element);
  await attendsLeRendu();
  return element;
};

describe("Les titres des composants de mise en avant", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  test("le callout ne rend pas de titre vide quand aucun titre n'est fourni", async () => {
    const callout = await creeLeComposant("dsfr-callout", { text: "Un texte" });

    expect(callout.shadowRoot!.querySelector(".fr-callout__title")).toBeNull();
  });

  test("le callout rend son titre quand il est fourni", async () => {
    const callout = await creeLeComposant("dsfr-callout", { text: "Un texte", title: "Un titre" });

    expect(callout.shadowRoot!.querySelector(".fr-callout__title")?.textContent).toBe("Un titre");
  });

  test("l'alerte de taille md ne rend pas de titre vide quand aucun titre n'est fourni", async () => {
    const alerte = await creeLeComposant("dsfr-alert", {
      size: "md",
      text: "Un texte",
      "has-description": "",
    });

    expect(alerte.shadowRoot!.querySelector(".fr-alert__title")).toBeNull();
  });

  test("l'alerte rend son titre quand il est fourni", async () => {
    const alerte = await creeLeComposant("dsfr-alert", { size: "md", title: "Un titre" });

    expect(alerte.shadowRoot!.querySelector(".fr-alert__title")?.textContent).toBe("Un titre");
  });
});
