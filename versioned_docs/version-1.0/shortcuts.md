---
title: Create and manage shortcuts
---


A shortcut is a button in Viwelta's panel. Open **Shortcut → Settings → Buttons** to add or edit buttons.

## Change a button you already use

1. Open Safari's Page Menu → Viwelta → Shortcut.
2. Tap the adjustment icon at the top → Settings under the site's address → Buttons.
3. Find the button, open its ⋯ menu, and choose Edit.
4. Change its name, icon, or colors and check the preview. Keep the action type; changing the action type requires a new button.
5. Save, then use ← to return to the running panel and check the button.

A button that cannot run on the current page uses an inactive appearance. Check custom colors on a page where its target exists. Color emoji keep their own colors, so use a regular symbol if you want to see an icon-color change clearly.

{/* 【画像：English Buttons list with a button's ⋯ and Edit marked, its color preview, and the resulting active versus inactive button on the page】 */}

## Replace a missing or incorrect page target

1. Open that button's Edit screen using the steps above, on the website where you want to use it.
2. Use the target-selection control, then tap the actual page link or button. Choosing the page element does not mean you have saved the shortcut yet.
3. Finish the selection, review the selected target, then Save the shortcut.
4. Return to the panel and test it. Use Show on page if you need to inspect the original element first.

If the panel covers the target, [move it to another corner](./settings.md). A template's imported page-element buttons need this setup on each destination website.

{/* 【画像：English page-element editor's target selector, the actual next-page link outlined on the website, and the shortcut Save control after selection】 */}

## Use a button only in part of a website

Open the button's Edit screen → Advanced, set its scope path, and Save. For example, `/comic` makes it available in that section; `/` applies across the site. Visit both an included and an excluded page to check it. This controls where the button appears, not the destination of a Go to path action.

{/* 【画像：English Advanced scope set to /comic, followed by the panel on an included comic page and on an excluded page】 */}

## Choose an action

| Action | Purpose |
|---|---|
| Page element | Use a link or button on the current page |
| Go to path | Navigate to a path on the current site, such as `/` |
| Scroll | Move up/down by a distance, or scroll automatically |
| Read aloud | Read text from the site's configured reading area |
| Open favorites | Open the favorites list from the panel |
| Save to favorites | Start saving or updating the current page |

{/* 【画像：English Add shortcut form showing the six action types, name, and icon】 */}

## Add a page-element shortcut

1. Choose **Add shortcut** and **Page element**.
2. Choose the target, then tap a link or button on the website.
3. Enter a recognizable name and choose an icon.
4. Review its scope in **Advanced** and save.
5. Return to the shortcut panel and tap its icon to run it.

Use **Choose target** to replace a selection. **Show on page** outlines the original element so you can inspect or use it directly. Creating or deleting a shortcut does not delete the original page element.

## Name, icon, colors, and scope

Use the live Preview to check the button as you edit. Search icons or browse Arrows, Shapes, Symbols, and Numbers. You can also enter one character or emoji. Set the background and icon colors, or use automatic icon color to choose white or black for the background. Color emoji retain their own colors. Reset controls restore the color defaults.

Scope is a path starting with `/`. Use `/` for the whole site, or a narrower path such as `/comic`. Scope determines where the button is usable; it is different from the destination of a **Go to path** button. A navigation destination must also start with `/` and stay on this site.

{/* 【画像：English shortcut Advanced settings showing scope, icon search, custom emoji, and color controls】 */}

## Add favorite buttons

**Open favorites** and **Save to favorites** do not require selecting a page element. Choose the action, set a name, icon, and scope, then save. The save button opens the [favorite save/update workflow](./favorites.md). Saving an item hidden by privacy mode is blocked.

**Go to path** initially uses Home (`/`), which makes a convenient button for returning to the site entrance.

## Edit or remove

Open the button's actions to change its name, icon, colors, scope, or target. Save to apply changes; cancel to leave the saved button unchanged. Choose **Delete** and confirm to remove it.

The **Registered sites** list lets you open a saved site, manage its shortcut settings, and delete all its shortcuts. Open the actual target website to select page elements or a reading area; remote settings cannot preview its live page.

If an element is missing, ambiguous, unavailable, or out of scope, the button cannot run safely. Select it again on the correct page. Some website-specific links and controls may not work as shortcuts.

Continue with [Layouts and templates](./layouts-templates.md), [Scrolling](./scrolling.md), or [Read aloud](./read-aloud.md).

## Scope and unavailable buttons

Scope is matched by path segments: `/comic` applies to `/comic` and `/comic/123`, but not `/comics`. Buttons outside the current scope are omitted from the running panel. In-scope buttons whose target is missing, disabled, or ambiguous remain unavailable with a reason; inspect their label/tooltip or try the action to see the message.

The action type is selected when creating a shortcut and is locked when editing an existing one. To change a page-element button into another action type, create a new shortcut instead. Other settings appropriate to that action remain editable. Names are limited to 100 characters.

If a custom grid layout is in use, arrange buttons in **Layout** rather than trying to reorder them in the button list. Choosing **Show on page** returns you to the page with the target outlined; it is a way to inspect or operate the original target, not another saved shortcut.
