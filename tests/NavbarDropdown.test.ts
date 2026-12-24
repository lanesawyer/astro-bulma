import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import NavbarDropdown from "../src/components/NavbarDropdown.astro";

const render = async (
  props: Record<string, unknown> = {},
  slots: Record<string, string> = {},
) => {
  const container = await AstroContainer.create();
  return container.renderToString(NavbarDropdown, {
    props,
    slots: { default: '<a class="navbar-item" href="/about">About</a>', ...slots },
  });
};

describe("NavbarDropdown", () => {
  it("opens from a button, so the keyboard can reach it", async () => {
    const html = await render({ label: "More" });
    expect(html).toMatch(/<div class="navbar-item has-dropdown is-hoverable"/);
    expect(html).toMatch(/<button type="button" class="navbar-link"[^>]*>\s*More\s*<\/button>/);
    expect(html).toMatch(/<div class="navbar-dropdown"[^>]*>\s*<a class="navbar-item" href="\/about">/);
  });

  it("can link the label to a page", async () => {
    const html = await render({ label: "Docs", href: "/docs" });
    expect(html).toMatch(/<a class="navbar-link" href="\/docs"[^>]*>\s*Docs\s*<\/a>/);
    expect(html).not.toContain("<button");
  });

  it("takes a label with markup", async () => {
    expect(await render({}, { label: "<strong>Me</strong>" })).toMatch(
      /<button[^>]*>\s*<strong>Me<\/strong>\s*<\/button>/,
    );
  });

  it("applies the modifiers, classes and attributes", async () => {
    const html = await render({
      label: "More",
      right: true,
      up: true,
      boxed: true,
      arrowless: true,
      class: "mine",
      "data-id": "3",
    });
    expect(html).toMatch(
      /<div class="navbar-item has-dropdown has-dropdown-up is-hoverable mine" data-id="3"/,
    );
    expect(html).toContain('class="navbar-link is-arrowless"');
    expect(html).toContain('class="navbar-dropdown is-right is-boxed"');
  });
});
