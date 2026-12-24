import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Button from "../src/elements/Button.astro";

const render = async (props: Record<string, unknown> = {}) => {
  const container = await AstroContainer.create();
  return container.renderToString(Button, { props, slots: { default: "Save" } });
};

describe("Button", () => {
  it("applies the modifiers", async () => {
    const html = await render({ color: "primary", size: "medium", rounded: true });
    expect(html).toContain('class="button is-primary is-medium is-rounded"');
    expect(html).not.toContain("aria-busy");
  });

  it.each([
    ["button", {}],
    ["a", { href: "/save" }],
  ])("shows a loading %s as busy", async (tag, props) => {
    const html = await render({ ...props, loading: true });
    expect(html).toMatch(new RegExp(`<${tag} [^>]*class="button is-loading"[^>]*aria-busy="true"`));
  });
});
