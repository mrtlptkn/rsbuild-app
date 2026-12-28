import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
	plugins: [
		pluginReact({
			reactCompiler: false, // otomatik memoisation açık. React componentin memoize edileceğine kendisi karar verir.
		}),
		pluginTailwindcss(),
	],
});
