---
title: Favorite site settings
---


Site settings control the **page name saved as progress** and the **identity used to find an existing favorite**. These are separate: “Chapter 12” can be a page name, while a series title identifies the favorite across chapters.

## Fix a saved page name that never changes between chapters

For example, a website may show the series title in its main heading on every chapter. If favorites always show that title, choose the chapter label as the page-name source instead. Keep the series as the favorite's name and use Chapter 12 as its saved page name.

1. Open a chapter on the target site, then open Favorites.
2. Tap the adjustment icon → Settings under the site's address. This opens Site settings; do not choose Settings under All sites.
3. In Saved page name, change Detect automatically to Selected element. Tap Choose element and tap the chapter label on the page.
4. Check that the retrieved result contains the chapter you are viewing, then Save the settings.
5. Save the page to the existing favorite and check its saved page name. Go to a different chapter and repeat to verify the same rule gets its chapter label too.

This changes how future saves obtain the position label. It does not rewrite existing favorites merely by saving the setting.

{/* 【画像：English favorites menu pointing to the site's Settings, the Chapter 12 label selected on the page, and Saved page name showing Chapter 12 before saving】 */}

## Display only the chapter number

If the retrieved text is `Episode １２ — The shore`, add a number-extraction formatting step, select the occurrence containing １２, normalize digits if wanted, and add `Chapter ` before the result. Check that the preview becomes `Chapter 12`, then save. Save the current page to the favorite again to use that result.

Do not add formatting just because it is available. Keep the original text if it already identifies your reading position clearly.

{/* 【画像：English formatting kind and number selection, prefix input, preview changing Episode １２ — The shore to Chapter 12, and the save control】 */}

## Stop chapters being saved to the wrong favorite

Saved page names and favorite matching solve different problems. Do not match a series using a chapter number that changes on every page.

1. Open Site settings through the favorites menu above and find Match existing favorites.
2. Choose information that stays the same within one work and differs between works: a suitable URL scope, the shared part of a tab title, or a series-title element.
3. For extracted text, check Text used for matching and the matching count, not just the source text.
4. Save the settings. On the next chapter save, use Choose existing to link the correct favorite if needed.
5. Save a different chapter of the same work and check that it updates that item. Check another work separately before relying on the rule.

{/* 【画像：English Match existing favorites settings showing a series title as the matching value while the saved page name contains Chapter 12, plus the Choose existing confirmation】 */}

## Choose a page-name source

Open **Favorites settings → Site settings** on the target website. Choose automatic detection or select the element containing the page title/progress text. Check the current result before saving. This source applies to future saves on this site.

If the selected element is missing, empty, or matches multiple elements, saving is blocked until you select it again. When editing another site's settings remotely, live element selection and result checks require opening that site.

{/* 【画像：English site settings showing automatic/selected source, the element picker, and read-only current result】 */}

## Format a page name

Formatting steps run in order. Available operations include removing a prefix/suffix, replacing text (use an empty replacement to remove it), extracting a regular-expression capture, and extracting a numbered occurrence of a number. You can add text before or after the result.

Number extraction counts from **1**, supports full-width and half-width digits, and treats a decimal as one number. Digits can be kept or normalized to half-width. Regular-expression extraction uses the **first capture group** `(…)`.

For example, a number-extraction step on `Episode １２ — Title`, followed by half-width normalization and a prefix `Chapter `, can produce `Chapter 12`. Always check the displayed final result. If formatting fails, a save can fall back to the retrieved original page name and show a notice. An invalid/empty extraction in an editor may need correction before saving.

Individual favorites can enable their own formatting in details; review the result there as well.

{/* 【画像：English formatting editor with numbered steps and a before/after result such as Episode １２ → Chapter 12】 */}

## Match an existing favorite

Choose the information shared across related pages: URL and saved scope, Safari tab title, or extracted text. Text matching can use the full text, a separator and part number (starting at 1), or the first regular-expression capture group. Review the retrieved text, matching value, and count of matching favorites.

Changing this rule does not automatically relink every existing favorite. On the next save, use **Choose existing** to link the right item again. If the rule or page changes while saving, cancel and restart.

## Default tags

Set the tags to apply when creating favorites on this site. Changing defaults does not alter existing items. Save or cancel changes before switching settings tabs.

## Automatic titles and formatting controls

Automatic page naming looks for a visible page heading, then uses the Safari tab title or page address if no heading is found. If it picks navigation or the wrong heading, use Selected element instead.

Use **Add formatting step** to append a rule and the step's delete control to remove it; up to **20 steps** are supported. Change the kind in the step's selector. Rules run in their displayed order; there is no drag-reorder control for formatting steps. Trimming removes matching text only at the beginning/end. Replacement replaces every literal match, not a regular-expression pattern. Prefix/suffix additions and digit normalization belong to number/regular-expression extraction steps. Preview the result before saving.

Turning off an individual favorite's custom formatting returns it to the site's formatting behavior. Site formatting is used when reading position is saved again; changing a site's rules is not a bulk rewrite of every existing favorite's stored title. Individual editing can preview/reformat the stored raw title where available.

For identity extraction, a separator selects a **1-based part (1–100)**. A regular expression must have a nonempty first capture group. Check **Text used for matching** rather than the full source text alone. A valid identity that happens to match no item is different from a missing/invalid identity, which prevents a save.

{/* 【画像：English Add/delete formatting controls and identity source, split-part number, final matching value, and matching-count preview】 */}
