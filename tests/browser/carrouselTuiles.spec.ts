import { mount, unmount } from "svelte";
import { expect, test } from "vitest";
import { page } from "vitest/browser";
import CarrouselsTuiles from "./CarrouselsTuiles.svelte";

test("dimensionne et fait défiler les tuiles projetées en Svelte", async () => {
  const largeurInitiale = window.innerWidth;
  const hauteurInitiale = window.innerHeight;
  const cible = document.createElement("div");
  document.body.appendChild(cible);
  await page.viewport(390, 844);
  const composant = mount(CarrouselsTuiles, { target: cible });

  try {
    const svelte = cible.querySelector("#carrousel-svelte")!;
    const webComponent = cible.querySelector("lab-anssi-carrousel-tuiles")!;
    await expect.poll(() => webComponent.shadowRoot).toBeTruthy();

    const conteneur = svelte.querySelector<HTMLElement>('[role="region"]')!;
    const tuiles = Array.from(svelte.querySelectorAll("article"));
    const boutons = Array.from(svelte.querySelectorAll("button"));
    const [precedent, suivant] = boutons;

    const largeurAttendue = conteneur.clientWidth - 32;
    expect(tuiles[0].clientWidth).toBe(largeurAttendue);
    expect(getComputedStyle(tuiles[0]).scrollSnapAlign).toBe("center");
    expect(conteneur.scrollWidth).toBeGreaterThan(conteneur.clientWidth);
    expect(precedent.disabled).toBe(true);
    expect(suivant.disabled).toBe(false);

    suivant.click();
    await expect
      .poll(() => {
        const tuile = tuiles[1].getBoundingClientRect();
        const region = conteneur.getBoundingClientRect();
        return Math.abs(tuile.left + tuile.width / 2 - (region.left + region.width / 2));
      })
      .toBeLessThan(2);
    expect(precedent.disabled).toBe(false);

    suivant.click();
    await expect.poll(() => suivant.disabled).toBe(true);
    expect(conteneur.scrollLeft + conteneur.clientWidth).toBeGreaterThanOrEqual(
      conteneur.scrollWidth - 1,
    );

    await page.viewport(1440, 900);
    expect(getComputedStyle(tuiles[0]).flexGrow).toBe("1");
    expect(tuiles[0].clientWidth).toBe(tuiles[1].clientWidth);
    expect(conteneur.scrollWidth).toBeLessThanOrEqual(conteneur.clientWidth + 1);
  } finally {
    await unmount(composant);
    cible.remove();
    await page.viewport(largeurInitiale, hauteurInitiale);
  }
});

test("projette les tuiles et navigue en Web Component", async () => {
  const largeurInitiale = window.innerWidth;
  const hauteurInitiale = window.innerHeight;
  const cible = document.createElement("div");
  document.body.appendChild(cible);
  await page.viewport(390, 844);
  const composant = mount(CarrouselsTuiles, { target: cible });

  try {
    const webComponent = cible.querySelector("lab-anssi-carrousel-tuiles")!;
    await expect.poll(() => webComponent.shadowRoot).toBeTruthy();

    const tuiles = Array.from(webComponent.querySelectorAll("article"));
    expect(tuiles).toHaveLength(3);

    const boutons = Array.from(webComponent.shadowRoot!.querySelectorAll("button"));
    const [precedent, suivant] = boutons;
    expect(precedent).toBeTruthy();
    expect(suivant).toBeTruthy();
  } finally {
    await unmount(composant);
    cible.remove();
    await page.viewport(largeurInitiale, hauteurInitiale);
  }
});
