import type { ProjectInput } from "../schema";

/* Source: github.com/laleet008/nexus-ui. Code excerpts are trimmed, not rewritten. */
export const nexusUi: ProjectInput = {
  slug: "nexus-ui",
  title: "Nexus UI",
  tagline: "An accessible React component library, documented in Storybook.",
  year: "2026",
  role: "Design & engineering",
  context: "personal",
  status: "live",
  liveUrl: "https://nexus-ui-eosin.vercel.app",
  repoUrl: "https://github.com/laleet008/nexus-ui",
  stack: ["React 19", "TypeScript", "CSS Modules", "Floating UI", "Storybook", "Vite", "Vitest", "Testing Library", "axe-core", "Playwright"],
  summary:
    "A React component library with 66 components, two layers of design tokens, three example screens and full Storybook documentation. Every component works with the keyboard and screen readers (WCAG 2.2 AA, following the WAI-ARIA Authoring Practices) and supports light and dark themes, reduced motion, forced colours and right-to-left layouts.",
  problem:
    "Accessibility in a component library can't be bolted on per component. Focus trapping, roving focus, typeahead, dismissal and layering have to behave the same way in a Modal, a Menu and a Combobox, and the rules need checks that fail the build instead of relying on review.",
  approach:
    "Shared behaviour lives once in hooks and primitives (focus trap, roving focus, typeahead, dismissal, scroll lock, presence, layer stack) and components compose them; Floating UI is used only for positioning. Styling is CSS Modules on custom properties with no runtime cost, and semantic colours use `light-dark()`, so switching theme is a `color-scheme` change rather than a second stylesheet. Native elements come first, so forms submit and validate without extra code.",
  highlights: [
    {
      title: "A layer stack so nested overlays close one at a time",
      body: [
        "Open a Menu inside a Popover inside a Modal and press Escape: only the topmost one should close. Every dialog, popover and menu registers itself in a shared layer stack, and dismissal and focus trapping only act when their layer is on top.",
        "React runs child effects before parent effects, so when nested layers mount together the child registers first. `pushLayer` handles that by inserting a parent beneath any layer it already contains.",
      ],
      code: {
        lang: "ts",
        file: "src/primitives/layerStack.ts",
        source: `export function pushLayer(layer: Layer): () => void {
  const containedIndex = stack.findIndex((existing) => containsLayer(layer, existing));
  if (containedIndex === -1) stack.push(layer);
  else stack.splice(containedIndex, 0, layer);
  return () => {
    const index = stack.indexOf(layer);
    if (index !== -1) stack.splice(index, 1);
  };
}`,
      },
    },
    {
      title: "Design tokens enforced by a test",
      body: [
        "Primitive tokens (`--nx-ink-500`, `--nx-space-4`) feed semantic tokens (`--nx-color-fg-muted`, `--nx-shadow-popover`), and components may only use the semantic and scale layers.",
        "A unit test scans every component stylesheet and fails on undefined tokens, raw colours, raw durations or numeric `z-index`, and checks that every duration token collapses under reduced motion.",
      ],
      code: {
        lang: "ts",
        file: "src/tokens/tokens.test.ts",
        source: `it('collapses every duration under reduced motion', () => {
  const durations = [...definedTokens].filter((token) => token?.startsWith('--nx-duration-'));
  const reduced = /\\[data-motion='reduce'\\]\\s*{([^}]*)}/.exec(tokenSource)?.[1] ?? '';
  for (const token of durations) expect(reduced, token).toContain(\`\${token ?? ''}:\`);
});`,
      },
    },
    {
      title: "Accessibility checked at three levels",
      body: [
        "`eslint-plugin-jsx-a11y` runs while editing, axe-core runs in the unit tests for every component and example screen, and Playwright runs axe against the built Storybook, which adds colour contrast in both themes and right-to-left.",
        "Behaviour tests assert focus order, focus return, keyboard models, live-region announcements and accessible names with Testing Library, querying by role and name the way assistive technology does. Coverage below 85% fails the run.",
      ],
    },
  ],
  next: "Test the components by hand with NVDA, JAWS, VoiceOver and TalkBack (checks so far are automated and rule-based), cover server-side rendering with tests, and publish the package to npm.",
  accent: "#E6D36A",
  accentOnLight: "#73622A",
  featured: true,
  preview: "browser",
};
