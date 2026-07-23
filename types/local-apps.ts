/**
 * Local Apps Type Definitions
 * Adapted from: https://github.com/huggingface/huggingface.js/blob/main/packages/tasks/src/local-apps.ts
 * 
 * These types define the structure for local applications that can run the Qwen-Image-Edit model.
 */

export interface LocalAppSnippet {
	/**
	 * Title of the snippet
	 */
	title: string;
	/**
	 * Optional setup guide
	 */
	setup?: string;
	/**
	 * Content (or command) to be run
	 */
	content: string | string[];
}

/**
 * Elements configurable by a local app.
 * Defines how local applications should integrate with the Qwen-Image-Edit model.
 */
export type LocalApp = {
	/**
	 * Name that appears in buttons
	 */
	prettyLabel: string;
	/**
	 * Link to get more info about a local app (website etc)
	 */
	docsUrl: string;
	/**
	 * Additional links to display (max 2)
	 */
	links?: { label: string; url: string }[];
	/**
	 * main category of app
	 */
	mainTask: "image-to-image" | "image-generation";
	/**
	 * Whether to display a pill "macOS-only"
	 */
	macOSOnly?: boolean;

	comingSoon?: boolean;
	/**
	 * IMPORTANT: function to figure out whether to display the button on a model page's main "Use this model" dropdown.
	 */
	displayOnModelPage: () => boolean;
} & (
	| {
			/**
			 * If the app supports deeplink, URL to open.
			 */
			deeplink: (modelId: string, filepath?: string) => URL;
	  }
	| {
			/**
			 * Terminal snippet to copy/paste for running the model locally
			 * Supports placeholders like {{MODEL_ID}} and {{QUANT_TAG}}
			 */
			snippet: (modelId: string, filepath?: string) => string | string[] | LocalAppSnippet | LocalAppSnippet[];
	  }
);

export type LocalAppKey = string;
