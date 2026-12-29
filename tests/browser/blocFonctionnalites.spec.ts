import { beforeEach, describe, expect, test } from "vitest";
import "$lib/composants/BlocFonctionnalites.svelte";
import "src/webcomponents/DsfrButton.webc.svelte";

const attendsLeRendu = () => new Promise((resolve) => requestAnimationFrame(resolve));

describe("Le bloc de fonctionnalités cliquable", () => {
  let bloc: HTMLElement;

  const boutonsDeFonctionnalite = () => [
    ...bloc.shadowRoot!.querySelectorAll<HTMLButtonElement>(".lab-anssi-fonctionnalites__bouton"),
  ];

  beforeEach(async () => {
    document.body.innerHTML = "";
    bloc = document.createElement("lab-anssi-fonctionnalites");
    bloc.setAttribute("titre", "Les fonctionnalités clés");
    bloc.setAttribute("cliquable", "");
    bloc.setAttribute("active-defilement", "");
    (bloc as HTMLElement & { fonctionnalites: unknown[] }).fonctionnalites = [
      { titre: "Plan d'action", illustration: "plan.png" },
      { titre: "Indice cyber", illustration: "indice.png" },
    ];
    document.body.appendChild(bloc);
    await attendsLeRendu();
  });

  test("rend toutes les fonctionnalités atteignables au clavier", () => {
    const boutonsHorsTabulation = boutonsDeFonctionnalite().filter((bouton) => bouton.tabIndex < 0);

    expect(boutonsHorsTabulation).toHaveLength(0);
  });

  test("signale la fonctionnalité affichée avec aria-current", async () => {
    const [premier, second] = boutonsDeFonctionnalite();

    second.click();
    await attendsLeRendu();

    expect(premier.hasAttribute("aria-current")).toBe(false);
    expect(second.getAttribute("aria-current")).toBe("true");
  });

  const boutonDefilement = () =>
    bloc.shadowRoot!.querySelector<HTMLElement>(".lab-anssi-fonctionnalites__bouton-defilement")!;

  test("n'enveloppe pas le bouton de défilement dans un second élément interactif", () => {
    const hote = boutonDefilement();

    expect(hote.hasAttribute("role")).toBe(false);
    expect(hote.hasAttribute("tabindex")).toBe(false);
  });

  test("met le défilement en pause quand on active le bouton de défilement", async () => {
    const boutonInterne = () => boutonDefilement().shadowRoot!.querySelector("button")!;

    boutonInterne().click();
    await attendsLeRendu();

    expect(boutonInterne().textContent?.trim()).toBe("Lancer le défilement automatique");
  });
});
