import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Checkbox from "../src/forms/Checkbox.astro";

const render = async (props: Record<string, unknown>) => {
  const container = await AstroContainer.create();
  return container.renderToString(Checkbox, { props });
};

describe("Checkbox", () => {
  it("has no id unless given one, so a group doesn't repeat it", async () => {
    expect(await render({ name: "parts", value: "alto", label: "Alto" })).not.toContain("id=");
    expect(await render({ name: "agree", id: "agree-terms" })).toContain('id="agree-terms"');
  });
});
