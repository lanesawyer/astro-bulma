import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Radio from "../src/forms/Radio.astro";

describe("Radio", () => {
  it("has a space between the button and its label", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Radio, {
      props: { name: "size", value: "small", label: "Small" },
    });
    expect(html).toMatch(/<input[^>]*>\s+Small/);
  });
});
