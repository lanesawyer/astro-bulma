import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Navbar from "../src/components/Navbar.astro";

describe("Navbar", () => {
  it("opens its menu from a button, so the keyboard can reach it", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Navbar, {
      props: { menuId: "main-menu" },
    });
    expect(html).toMatch(
      /<button type="button" class="navbar-burger"[^>]* aria-controls="main-menu"/,
    );
    expect(html).toContain('<div id="main-menu" class="navbar-menu"');
  });
});
