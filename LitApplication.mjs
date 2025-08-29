import { html, render, TemplateResult, RenderOptions } from "lit-html";

export { html };

/** @template Base  */

/**
 * A mixin for applications to use lit-html for rendering.
 */
export const LitHTMLApplicationMixin = (Base) => class extends Base {
	/**
	 * The lit-html render options for this application class.
	 * @type {RenderOptions}
	 */
	static litOptions = {};

	/**
	 * The lit-html render options for this application instance.
	 * @private
	 * @type {RenderOptions}
	 */
	#litOptions;

	constructor({ litOptions, ...options }) {
		super(options);
		this.#litOptions = litOptions || {};
	}

	/**
	 * Get the lit-html render options for this application instance.
	 * @returns {RenderOptions} - The lit-html render options.
	 */
	get litOptions() {
		return { ...this.constructor.litOptions, ...this.#litOptions };
	}

	/**
	 * Render the application template.
	 * @param {ApplicationRenderContext} context                  - Context data for the render operation
	 * @param {RenderOptions} options                             - Options which configure application rendering behavior
	 * @returns {TemplateResult}                                  - The content to display in the application
	 */
	template(context, options) {
		throw new Error("Subclass must implement template()");
	}

	/**
	 * Render an HTMLElement for the Application.
	 * @param {ApplicationRenderContext} context                  - Context data for the render operation
	 * @param {RenderOptions} options                             - Options which configure application rendering behavior
	 * @returns {Promise<TemplateResult>}                         - The content to display in the application
	 */
	async _renderHTML(context, options) {
		if (this.template instanceof TemplateResult) return this.template;
		if (typeof this.template === "function") return this.template(context, options);

		throw new Error("Invalid template");
	}

	/**
	 * Replace the HTML of the application with the result provided by the rendering backend.
	 * @param {TemplateResult} result                             - The result returned by the application rendering backend
	 * @param {HTMLElement} content                               - The content element into which the rendered result must be inserted
	 * @param {RenderOptions} options                             - Options which configure application rendering behavior
	 */
	_replaceHTML(result, content, options) {
		render(result, content, this.litOptions);
	}
}

