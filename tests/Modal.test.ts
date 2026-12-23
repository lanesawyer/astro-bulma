import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Modal from "../src/components/Modal.astro";

const render = async () => {
  const container = await AstroContainer.create();
  return container.renderToString(Modal, {
    props: { id: "confirm", title: "Are you sure?" },
    slots: { default: "Body" },
  });
};

describe("Modal", () => {
  it("is a dialog labelled by its title", async () => {
    const html = await render();
    expect(html).toMatch(/id="confirm" role="dialog" aria-modal="true" aria-labelledby="confirm-title"/);
    expect(html).toMatch(/<p class="modal-card-title" id="confirm-title"[^>]*>Are you sure\?/);
  });

  it("has a close button that doesn't submit a form around it", async () => {
    expect(await render()).toMatch(/<button type="button" class="delete" aria-label="close"/);
  });
});
