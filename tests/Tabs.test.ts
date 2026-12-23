import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Tabs from "../src/components/Tabs.astro";

describe("Tabs", () => {
  it("renders a tab list where only the active tab can be tabbed to", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Tabs, {
      props: { tabs: [{ id: "all", label: "All" }, { id: "alto", label: "Alto" }] },
    });
    expect(html).toContain('role="tablist"');
    const tabs = html.match(/<a role="tab"[^>]*>/g) ?? [];
    expect(tabs).toHaveLength(2);
    expect(tabs[0]).toMatch(/aria-selected="true" tabindex="0"/);
    expect(tabs[1]).toMatch(/aria-selected="false" tabindex="-1"/);
  });
});
