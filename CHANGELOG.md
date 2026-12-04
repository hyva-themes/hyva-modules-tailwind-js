# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.6.3] - 2026-12-04

### Changed

-   Disabled text fields, checkboxes and radios show a `not-allowed` cursor.

### Fixed

-   Disabled text fields, and read only text fields that are not focused,
    now look different from editable ones, with a lighter dashed border.
    Disabled checkboxes and radios get the lighter border color.
    Change it with `--form-disabled-stroke` and `--form-disabled-border-style`.

## [1.6.2] - 2026-12-03

### Added

-   `--prose-brand` and `--prose-stroke` theme variables, to change the accent
    and border colors of every `prose` block at once.

### Changed

-   `prose` headings use the `--font-heading` font when the theme defines it,
    and the text color of the block (`currentcolor`) by default.
-   `prose` links are underlined, and lose the underline on hover.
    This is for accessibility. A link that has the same color as the text
    still shows as a link.

### Fixed

-   `--link-weight` no longer applies to `prose` links inside a heading or
    `strong`, so they keep the weight of their parent.

## [1.6.1] - 2026-12-01

### Added

-   A `utilities.css` module with the `stack` and `flex-wrap-balance` utilities.
-   A `variants.css` module with the `transparency-safe` and `transparency-reduce` variants,
    for translucent and blurred backgrounds that respect `prefers-reduced-transparency`.

### Changed

-   `list-none` also hides the details marker of Safari.
-   `transition-transform` also transitions `visibility`, so an element that slides out
    with `invisible` stays visible until the transition ends.

### Fixed

-   Checkboxes and radios show a pointer cursor, unless they are disabled.

## [1.6.0] - 2026-11-24

### Added

-   The `hyva-tokens` command now reads token files in the
    [Design Tokens 2025.10](https://www.designtokens.org/tr/2025.10/format/) format,
    including Resolver documents, with no extra `format` setting.

    Structured values such as color objects and dimensions are converted to
    CSS values, and `$type` is inherited from its group.

### Fixed

-   Token references to a camel case key, such as `{fontFamilies.standard}`,
    now point to the kebab case variable that is generated for that token
    (`var(--font-families-standard)` instead of `var(--fontFamilies-standard)`).

### Changed

-   The `hyva-fonts` command now uses [`@fylgja/fonts-provider`](https://github.com/fylgja/js-fonts-provider)
    for the providers, the config validation, the downloads and the fallback metrics.

    The generated CSS and font files are the same, and an existing
    `hyva-fonts.json` is reused, so a theme needs no new download.

-   Requires Node 22 or newer, as Node 20 reached its end of life in April 2026.

-   The `fonts` configuration is validated more strictly. Every option must
    have the right type, so `"preload": "true"` is now an error, and every value
    that ends up in the CSS, a file name or a URL is checked. Downloads must
    come over https from the provider's own hosts and be a woff2 file.

-   `"fallbacks": []` now gives the default `["sans-serif"]` instead of an
    empty font stack.

-   A font that cannot be measured for its adjusted fallback now gives a
    warning. Unused font files are still removed in that case, pruning is only
    skipped when a family could not be resolved or downloaded.

### Removed

-   The `renderFontsCss`, `renderFontFace`, `providers` and `providerIds`
    exports of `src/fonts/index.js`, along with the modules behind them.

## [1.5.0] - 2026-09-16

### Added

-   Added new Node command `hyva-fonts`, for self hosting the fonts declared in
    the new `fonts` array of `hyva.config.json`.

    Fonts are fetched from `fontsource` (the default), `google-fonts`,
    `bunny-fonts` or `fontshare`, or taken from the theme itself with `local`,
    and are reused between runs so a build makes no network requests unless the
    configuration changed. Each family also takes `cssSelector`,
    `adjustFallback` and `preload`. See `docs/fonts.md` for the full list.

-   Added base styles for the `<progress>` element.

    Progress bars get a consistent cross browser look, themable with
    `--progress-bar-color` and `--progress-bar-radius`.

-   Added base styles for form validation.

    Invalid fields (`:user-invalid` or `aria-invalid="true"`) get an error
    outline while unfocused, and the new `form-error-text` and
    `form-info-text` utilities style their messages. Colors come from
    `--form-error-color` and `--form-info-color`.

## [1.4.0] - 2026-07-09

### Added

-   Added support for pointing `tokens.src` at a Google Stitch Markdown
    export instead of a JSON file.

    Only the YAML frontmatter is used, and the `colors` group is renamed
    to the singular `color` automatically, matching Hyvä's convention.

-   Added `stripPrefix` and `rename` options to the `tokens` config in
    `hyva.config.json`, to unwrap a wrapping key path and align group
    naming without needing a custom build step.

-   Added a default `theme.css`, providing a fallback design-token palette

    (`primary`, `secondary`, `background`, `surface`, `ink`, `ink-muted`) for themes that don't define their own.

    Colors are defined in `oklch`.
    `lighter`/`darker` styles are derived via `color-mix()` from the base color, so overriding `--color-primary`/`--color-secondary` keeps the tints in sync automatically.

- Added `DESIGN.md`, an example design-token file demonstrating the Hyvä/Tailwind naming convention for a project's own design tokens.

### Changed

-   Bumped `@fylgja/props-builder` to `^2.2.0`.

    Figma-syntax token conversion no longer auto-unwraps every
    structural group at every nesting level, since this sometimes
    removed too much in real-world token files. A top-level `other`
    group and a redundant nested color group are still handled
    automatically; use the `stripPrefix`/`rename` options above to
    unwrap anything else explicitly.

-   Renamed the `fg`/`fg-secondary` color tokens to `ink`/`ink-muted`,
    fixing a naming inconsistency in favor of a clearer design-token syntax.

    `ink` pairs naturally with `surface` (the ink sits on a surface), rather than standing alone as an unrelated abbreviation.

## [1.3.0] - 2026-03-02

### Added

-   Added `area` option to `hyva.config.json` tailwind config.

    Allows customization of the Magento view area used when resolving module CSS paths (defaults to `frontend`, e.g. set to `adminhtml` for admin themes).

-   Added `includeExternalModules` option to `hyva.config.json` tailwind config.

    Allows the auto-inclusion of external modules from `hyva-themes.json` to be disabled.

-   Added `keepSource` flag to `exclude` entries in `hyva.config.json`.

    Allows a module's `@source` statement to be preserved while its CSS imports are skipped.

-   Added Prose element modifier variants to `prose.css` (e.g. `prose-headings:`, `prose-a:`, `prose-p:`).

    Allows Tailwind utilities to be scoped to specific child elements inside a `.prose` block.

-   Added `mediaDark` option to `hyva.config.json` tokens config.

    Allows customization of the dark mode media query used when generating `hyva-tokens.css`.

- Added GitHub Actions CI workflow to run tests on push and pull requests to `main`.
- Added SECURITY.md for vulnerability reporting.

### Changed

-   The `.gitignore` wildcard check now scans up the full directory tree (up to `$HOME`) instead of only the project root.

    This means allow-list patterns in parent directories are also detected.

-   Allow form utilities to be imported separately for custom form setups.

    Improves reusability with the theme's input-group add-ons.

- `from-tokens.js` and `to-style.js` are now sourced directly from `@fylgja/props-builder` instead of maintained as local copies.
- Replaced Jest with Node.js built-in test runner (`node:test`), removing the Jest dev dependency.
- Publish workflow now requires all tests to pass before publishing to npm.

### Fixed

- Fixed an issue where invalid `hyva.config.json` files did not produce error messages.

## [1.2.4] - 2025-11-20

### Added

- Debug helper for .gitignore issues with Tailwind v4 and sources
- Debug helper for sources with a invalid path

### Fixed

- Issue when the theme value has no `src` key.

## [1.2.3] - 2025-11-20

### Fixed

- Missing import in the `util/file.js` (thanks to @julien-desiage)

## [1.2.2] - 2025-10-16

### Changed

- Make the prose table color not specific to a config, use browser colors by default

### Fixed

- Encode issue for radio icon

## [1.2.1] - 2025-10-15

### Fixed

- Missing folder in package list

## [1.2.0] - 2025-10-15

### Added

- Added a lightweight, customizable `prose` utility, serving as a minimal alternative to the official `@tailwindcss/typography` plugin.
- Included a lightweight `forms` stylesheet, providing an alternative to the `@tailwindcss/forms` plugin with a smaller footprint.
- Introduced fallback CSS for Tailwind v2/v3 utilities to ensure backward compatibility with older modules when migrating to Tailwind v4.

## [1.1.1] - 2025-08-29

### Fixed

- Token format, to default instead of Figma, this allows the use of simple tokens without using the format option

## [1.1.0] - 2025-08-29

### Added

- Support for ESM syntax
- Added new Node command `hyva-init`, creating a initial config file.
- Added new Node command `hyva-tokens`, for building Tailwind Tokens based on a Design Tokens file.
- Added new Node command `hyva-source`, for building Tailwind v4 sources for each Hyva compatible module.

### Changed

- Bumped minimal Node version to version 20 to match the Tailwind v4 version

## [1.0.11] - 2025-02-18

### Fixed

- Throw an error when building TailwindCSS without a hyva-themes.json file

## [1.0.10] - 2024-10-18

### Fixed

-   The 1.0.9 tag was on the wrong commit.

    Release 1.0.10 should reference the correct code version.


## [1.0.9] - 2024-10-18

### Added

- New functions `twVar()` and `twProps()`, for using CSS variables in TailwindCSS

## [1.0.8] - 2023-04-15

### Fixed

- Dynamically determining basePath (thanks to @thijsdewitt)

## [1.0.7] - 2023-04-15

### Added

- `excludeDirs` argument to `postcssImportHyvaModules()` function (thanks to @grimlink)

## [1.0.6] - 2023-04-15

Fixes and updates

## 1.0.0 - 2022-04-15

Initial Release 🎉

[unreleased]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.6.3...HEAD
[1.6.3]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.6.2...1.6.3
[1.6.2]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.6.1...1.6.2
[1.6.1]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.6.0...1.6.1
[1.6.0]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.5.0...1.6.0
[1.5.0]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.4.0...1.5.0
[1.4.0]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.3.0...1.4.0
[1.3.0]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.2.4...1.3.0
[1.2.4]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.2.3...1.2.4
[1.2.3]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.2.2...1.2.3
[1.2.2]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.2.1...1.2.2
[1.2.1]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.2.0...1.2.1
[1.2.0]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.1.1...1.2.1
[1.1.1]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.1.0...1.1.1
[1.1.0]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.0.11...1.1.0
[1.0.11]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.0.10...1.0.11
[1.0.10]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.0.9...1.0.10
[1.0.9]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.0.8...1.0.9
[1.0.8]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.0.7...1.0.8
[1.0.7]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.0.6...1.0.7
[1.0.6]: https://github.com/hyva-themes/hyva-modules-tailwind-js/compare/1.0.1...1.0.6
