---
title: Troubleshooting
---


## Find the operation that fixes the problem

| What you see | What to do next |
|---|---|
| The panel covers a page button | Tap the panel, hold its top move handle, and move it to another corner. See [Panel settings](./settings.md). |
| A shortcut's color looks different or its icon is inactive | Open the actual page containing its target. Use Buttons → ⋯ → Edit to check/reselect the target, then Save. See [Shortcuts](./shortcuts.md). |
| The reading voice or speed is wrong | Open the rightmost settings button in the playback controls. See [Read aloud](./read-aloud.md). |
| Reading includes menus instead of the article | Open Shortcut settings → Site and select the reading area again; review the text and save. See [Read aloud](./read-aloud.md). |
| Every saved chapter has the same name | Set the saved page-name source to the chapter label, then save the page to the favorite again. See [Favorite site settings](./favorite-settings.md). |
| An update affects the wrong work | Review Match existing favorites and relink the correct existing item. See [Favorite site settings](./favorite-settings.md). |
| Imported template buttons do not work | Select each page target on the destination website and Save. See [Layouts and templates](./layouts-templates.md). |
| An item disappeared from Favorites | Check the active site/tag tab, clear search and tag filters, then check Privacy settings. See [Favorites](./favorites.md). |

{/* 【画像：English inactive shortcut with its reason, wrong saved chapter name, and favorites search/filter controls, with links to the corresponding repair steps】 */}

## Viwelta does not open

Check that the extension is enabled and allowed on this website. Reload the page and reopen it from Safari's extensions menu. Try a regular HTTP/HTTPS page; Some Safari pages and restricted content do not allow extensions. If a save is in progress, wait before reopening.

## Hidden content is wrong or returns

Open Hide elements, restore the page with Show all, and save. Then select the intended region again. Website redesigns and dynamic page structure can change matches. Hidden-element settings do not guarantee that network requests are blocked.

## A shortcut does nothing

Check its scope, action type, and target. **Show on page** reveals the original element for inspection. If no target or several targets match, reselect it. A template's page targets must be configured after loading. If a follow-up target was deleted or is cyclic, choose a valid action or Do nothing.

## Auto scroll or reading stops

Manual input interrupts automatic scrolling and its repeated sequence. Repetition stops if the next page cannot be confirmed. Reading may require tapping resume after navigation. Check the selected reading region and available voice, and stop another speech session first.

## A favorite saves to the wrong item

Check the saved scope and site identity rule. Use Choose existing to link the right item. Similar-name warnings do not merge items automatically. If another tab changed the entry, reopen it. If the matching item/default tags are hidden by privacy mode, disable the mode before saving.

## New-content checks do not find an update

First confirm that a page without a next page was saved and that tags/overrides include the favorite. Check the detection method and status report. **Recheck** does not add new-content tags; use **Check for new content** for waiting items.

Pages requiring sign-in or sites that load their contents after opening may not support automatic checks. A missing or uncertain target is reported rather than treated as new content. Some sites cannot be supported just by changing a selection.

## Sync or restore is delayed

Check iCloud sign-in, network, and free space, then request Sync now. Pending cloud work does not mean local changes were lost. Account-change protection requires returning to the original account. An oversized backup remains local; invalid backup data is not restored.

## Domain migration needs review

Review the old/new domain and which site's settings will be kept. A conflict or failed backup can prevent automatic migration. Reopen the editor if another tab changed domain settings. You can manage domains manually with automatic following off.

## Still need help?

Visit [Support](/support). Include your app and OS versions, the steps you tried, and what you expected versus what happened.

{/* 【画像：English error message and the app version display, with personal information removed】 */}
