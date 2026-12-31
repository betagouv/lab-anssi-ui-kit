import { expect, test, vi } from "vitest";
import "../../src/webcomponents/DsfrTooltip.webc.svelte";

test("préserve les descriptions existantes et retire sa référence au retrait du déclencheur", async () => {
  const tooltip = document.createElement("dsfr-tooltip");
  tooltip.id = "tooltip-test";
  tooltip.setAttribute("content", "Infobulle");
  const bouton = document.createElement("button");
  bouton.setAttribute("aria-describedby", "description-existante");
  tooltip.appendChild(bouton);
  document.body.appendChild(tooltip);

  try {
    await vi.waitFor(() => {
      expect(bouton.getAttribute("aria-describedby")).toBe(
        "description-existante tooltip-test-description",
      );
    });
    document.body.appendChild(bouton);
    await vi.waitFor(() => {
      expect(bouton.getAttribute("aria-describedby")).toBe("description-existante");
    });
  } finally {
    bouton.remove();
    tooltip.remove();
  }
});
