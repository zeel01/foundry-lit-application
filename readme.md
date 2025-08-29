# lit-application

An implementation of Foundry VTT's `ApplicationV2` for rendering [lit-html](https://lit.dev/) templates.

## Features

- Provides a mixin and class for building Foundry VTT applications using lit-html.
- Supports both static and dynamic templates.
- Allows configuration of lit-html render options.

## Usage

### Basic Example

```javascript
import { LitHTMLApplication, html } from "./LitApplication.mjs";

new LitHTMLApplication({
	template: (context, options) => html`<h1>Hello, ${context.name}!</h1>`
});
```

### Using the Mixin

```javascript
import { LitHTMLApplicationMixin, html } from "./LitApplication.mjs";

class MyApp extends LitHTMLApplicationMixin(foundry.applications.api.ApplicationV2) {
	template(context, options) {
		return html`<div>Custom content</div>`;
	}
}
```

## API

### `LitHTMLApplicationMixin(Base)`

A mixin that adds lit-html rendering to a Foundry application class.

- `template(context, options)`: Must be implemented by subclasses. Returns a lit-html `TemplateResult`.
- `litOptions`: Instance and static options for lit-html rendering.

### `LitHTMLApplication`

A ready-to-use application class extending Foundry's `ApplicationV2` with lit-html support.

#### Constructor Options

- `template`: A function `(context, options) => TemplateResult` or a static `TemplateResult`.
- `litOptions`: Options for lit-html rendering.
- `options`: Additional Foundry application options.

## Notes

- The `template` option is required and must be a function or a lit-html `TemplateResult`.
- Do not pass a string as the template; use the `html` template tag.