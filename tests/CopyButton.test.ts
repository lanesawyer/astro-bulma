import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import CopyButton from "../src/components/CopyButton.astro";

const render = async (
  props: Record<string, unknown> = {},
  slots: Record<string, string> = {},
) => {
  const container = await AstroContainer.create();
  return container.renderToString(CopyButton, { props: { value: "ABC123", ...props }, slots });
};

describe("CopyButton", () => {
  it("is a button that carries the text to copy", async () => {
    const html = await render();
    expect(html).toMatch(/<button type="button" class="button"[^>]* data-copy="ABC123"/);
    expect(html).toContain('data-copy-done="Copied"');
    expect(html).toMatch(/<span data-copy-label[^>]*>Copy<\/span>/);
  });

  it("escapes the text", async () => {
    expect(await render({ value: '"><script>' })).not.toContain('"><script>');
  });

  it("passes the label and the button's props on", async () => {
    const html = await render(
      { color: "info", size: "small", "aria-label": "Copy the code", copiedLabel: "Got it" },
      { default: "Copy code" },
    );
    expect(html).toContain('class="button is-info is-small"');
    expect(html).toContain('aria-label="Copy the code"');
    expect(html).toContain('data-copy-done="Got it"');
    expect(html).toMatch(/<span data-copy-label[^>]*>Copy code<\/span>/);
  });
});
