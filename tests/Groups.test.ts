import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Buttons from "../src/elements/Buttons.astro";
import IconText from "../src/elements/IconText.astro";
import Tags from "../src/elements/Tags.astro";

type Component = Parameters<AstroContainer["renderToString"]>[0];

const render = async (component: Component, props: Record<string, unknown> = {}) => {
  const container = await AstroContainer.create();
  return (await container.renderToString(component, { props, slots: { default: "Content" } }))
    .replace(/\s+/g, " ")
    .trim();
};

describe.each([
  ["Buttons", Buttons, "buttons"],
  ["Tags", Tags, "tags"],
])("%s", (_name, component, base) => {
  it("renders the group", async () => {
    expect(await render(component)).toContain(`<div class="${base}">`);
  });

  it("applies the modifiers, classes and attributes", async () => {
    const html = await render(component, {
      size: "medium",
      align: "right",
      addons: true,
      class: "mt-2",
      "data-id": "3",
    });
    expect(html).toContain(
      `<div class="${base} are-medium is-right has-addons mt-2" data-id="3">`,
    );
  });
});

describe("IconText", () => {
  it("puts the text next to a solid icon", async () => {
    const html = await render(IconText, { icon: "fa-calendar", class: "mr-4", "data-id": "3" });
    expect(html).toContain('<span class="icon-text mr-4" data-id="3">');
    expect(html).toContain('<i class="fas fa-calendar" aria-hidden="true">');
    expect(html).toContain("<span>Content</span>");
  });

  it("passes the icon options to the icon", async () => {
    const html = await render(IconText, {
      icon: "fa-github",
      variant: "fab",
      size: "small",
      color: "info",
    });
    expect(html).toContain('<span class="icon is-small has-text-info">');
    expect(html).toContain('<i class="fab fa-github"');
  });
});
