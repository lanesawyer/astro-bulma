import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Control from "../src/forms/Control.astro";
import Field from "../src/forms/Field.astro";

type Component = Parameters<AstroContainer["renderToString"]>[0];

const render = async (
  component: Component,
  props: Record<string, unknown> = {},
  slots: Record<string, string> = {},
) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(component, {
    props,
    slots: { default: "Content", ...slots },
  });
  return html.replace(/\s+/g, " ").replace(/> | </g, (match) => match.trim());
};

describe("Control", () => {
  it("applies the modifiers, classes and attributes", async () => {
    expect(await render(Control)).toContain('<div class="control">Content</div>');
    const props = { expanded: true, loading: true, size: "small", class: "mt-2", "data-id": "3" };
    expect(await render(Control, props)).toContain(
      '<div class="control is-expanded is-loading is-small mt-2" data-id="3">',
    );
  });
});

describe("Field", () => {
  it("has no label unless it is given one", async () => {
    expect(await render(Field)).not.toContain("<label");
  });

  it.each([{}, { horizontal: true }])("labels its control (%o)", async (props) => {
    const html = await render(Field, { ...props, label: "Bio", for: "bio" });
    expect(html).toContain('<label class="label" for="bio">Bio</label>');
  });

  it.each([{}, { horizontal: true }])("takes a label with markup (%o)", async (props) => {
    const label = "Bio <em>(optional)</em>";
    const html = await render(Field, { ...props, for: "bio" }, { label });
    expect(html).toContain('<label class="label" for="bio">Bio<em>(optional)</em></label>');
  });
});
