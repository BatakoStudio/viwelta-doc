---
title: Favorites and tags
---


Favorites save where you are reading, together with a name, saved page name, optional memo, tags, and update-check preference.

## Remember which chapter you reached

An item's name identifies the work or series. Its saved page name identifies the reading position, such as a chapter or episode. The saved URL is where it actually opens.

| Information | Example | Use |
|---|---|---|
| Favorite name | A walk by the sea | Find the same work across chapters |
| Saved page name | Chapter 12 | See how far you have read |
| Saved URL | The address of Chapter 12 | Return to that chapter |

Saving Chapter 13 to the same favorite updates its URL and saved page name. It does not need a separate favorite for every chapter. This is a saved reading position, not a record of every chapter you have read. Changing the displayed page name alone does not change the destination URL. For names that show the same series title on every chapter, see [Choose and format the saved page name](./favorite-settings.md).

{/* 【画像：English favorite showing A walk by the sea and Chapter 12, alongside the same item after saving Chapter 13; mark the unchanged favorite name and changed saved page name】 */}

## Save your place, then return later

1. Open the chapter you want to remember. Open a Save to favorites shortcut, or start saving from Favorites.
2. For a new work, create an item and give it a recognizable name. To advance an existing work, choose its existing item if a chooser appears. A single match can update immediately.
3. Open Favorites and check its saved page name.
4. Navigate to another chapter without saving it.
5. Open Favorites from Viwelta's feature chooser or an Open favorites shortcut, then open the saved item. Check that it returns to the chapter you saved, not the one you just left.

{/* 【画像：English save flow for a new versus existing favorite, then a different chapter open behind Favorites and the saved item used to return to Chapter 12】 */}

## Change the name or memo without advancing the position

In Favorites, open the small downward chevron beside the item, then tap its pencil-shaped Edit control. Change the name, memo, or tags, then Save. Return to the list and check the result. This keeps the saved URL; use Save to favorites on the actual new chapter when you want to advance the reading position.

{/* 【画像：English favorite details entry, Edit form with name and memo, and the unchanged saved chapter after saving the edit】 */}

## Organize with tags and show a tag as a tab

1. In Favorites, open the small downward chevron beside an item to reveal its details, then tap the pencil-shaped Edit control. Tapping the favorite's title opens its saved page instead.
2. In the tag editor, select existing tags or enter a new tag and add it. Save the favorite to apply the assignment.
3. Open the adjustment icon → Settings under All sites → Tags. Find the assigned tag and use its pin control to show it as a tab. Creating or assigning a tag alone does not pin it.
4. To change a tag's name or color, open its Edit control in this tag-management screen, change it, and Save the edit. These changes apply across sites.
5. Return to the favorites list and open the pinned tab. It can include favorites from different websites.

To assign tags to several items, use Select in the list, select the favorites, then Change tags. Change the tags you need and press Apply. For tag order, drag the handles in tag management; moving a tag does not pin or unpin it.

{/* 【画像：English favorite row's details chevron and pencil Edit, new-tag input in the favorite editor, and shared Tags management with pin, color editing, and reorder handles】 */}

## Hide tagged favorites temporarily

Open Favorites → adjustment icon → Settings under All sites → Privacy. Choose Tags to hide, enable Privacy mode, and Save. Return to the list to check which items are hidden. To show them again, open the same Privacy settings, turn the mode off, and Save. This does not delete the favorites or encrypt them.

{/* 【画像：English Privacy tab with Tags to hide, Privacy mode, and Save, followed by the same favorites list with the mode on and off】 */}

## Save or update a page

1. Open the page to remember and choose **Save to favorites**.
2. Add a new favorite, or choose an existing favorite to update its saved page.
3. Check the name and page name. Add a memo and tags if useful.
4. Optionally configure the range of pages that automatically update this item, then save.
5. Use the undo action immediately after saving if you chose the wrong item. If another tab has since changed it, Viwelta keeps that newer state instead of overwriting it.

{/* 【画像：English save-favorite form showing new/existing choice, page name, memo, tags, and save control】 */}

A saved range must be on the same site and include the current page. Path matching uses complete segments, and specified query values must match. A site-wide range without conditions is not allowed. Leave it empty to choose the destination item each time. This setting helps select the item when saving; it does not continuously record every page you browse.

If a similar name is found, review it or continue creating a separate item. Similar names alone never trigger an automatic merge. If the page changes during saving, start again on the page you intend to save.

## Browse and manage

Open **Favorites** to view this site or use a pinned tag tab across sites. Search favorites, choose a tag tab, or select multiple tags in the tag filter; all selected tags must match. Close search to clear its query. Open a favorite to return to the saved page, or use **Open and read** for the reading workflow.

Open an item's details to change its name, memo, tags, individual page-name formatting, and new-content setting, or delete the item after confirmation. Deleting a favorite does not delete the original website page. Site-level deletion removes all favorites for that site; review the confirmation carefully.

{/* 【画像：English favorites list with site selector, search, pinned tag tabs, filter, item details, and Open and read】 */}

## Tags

- Create tags of **1–64 characters** and assign them to items.
- Pin tags to display them as tabs. New tags are not pinned automatically.
- Set colors or reset them. Drag handles to reorder tags; focused handles support Up/Down and Home/End.
- Rename a tag across all sites. Matching names merge.
- Delete a tag to remove it from favorites and site defaults; the favorites themselves remain.
- Set default tags for new favorites on a site. Existing favorites are unchanged.

For bulk edits, select favorites and choose **Change tags**. Checked means all selected items have a tag; a dash means only some have it. Only tags you change are applied when you confirm.

## Privacy mode

In Favorites settings, select **Tags to hide** and enable **Privacy mode**. Selected tags and favorites carrying any of them disappear from the view. Saves involving hidden items/tags are blocked as explained below.

The hidden-tag selection syncs across devices, but turning the mode on or off applies only to this device. This is a display filter, not encryption or deletion. See [Sync and backups](./sync-backups.md) and [Favorite site settings](./favorite-settings.md).

{/* 【画像：English privacy settings showing tags to hide and the device-local activation switch】 */}

## What happens when you press Save

Saving first looks for an existing favorite on the same site, using the current page/saved range or the site's identity rule. **One match updates that item immediately** with the current URL and page name. **Several matches open a chooser**; no match opens a new-favorite form. A save can report that an unchanged page is already saved instead of creating a duplicate.

To change an item's name, memo, tags, or individual formatting without advancing its reading position, open **Details → Edit**. That editor keeps its saved URL; the page/URL display is not an arbitrary address-editing field. To advance the position, open the page you want and use Save. Favorite names allow 100 characters and memos allow 2,000.

If a name/element identity rule is active, the saved-range field is hidden because matching uses that rule instead. Similar-name warnings offer **Review existing**, **Continue new registration**, and cancel; they do not silently merge items.

## Search scope and tag controls

The house tab lists this website (including its linked domains). A pinned tag tab lists favorites with that tag **across websites**. Text search filters the current tab; it is not a separate all-favorites view. It searches favorite name, saved page name, memo, and tags. Space-separated terms must all match, with normalized character width and case.

The tag filter adds more required tags to the active tab. Already pinned tags may be offered as their own tabs rather than choices in a cross-site tag search. Remove a selected filter chip to clear just that tag. Closing search clears its text and extra tag filters, while retaining the active house/tag tab.

To assign tags in bulk, choose **Select**, check items (or tap their rows), then **Change tags**. You can add a new tag in this editor and Apply it to the selected items. Cancel leaves their tags unchanged. An untouched mixed-state tag keeps each item's existing assignment.

In tag management, edit a tag's name/color and press its Save control; Reset color also needs that save. Cancel discards the edit. Pinning and reordering are saved by their own controls. Names are normalized for character width, surrounding/repeated spaces, and case when matching, so differently formatted equivalents do not create independent tags.

{/* 【画像：English favorites house/tag tabs, an example two-word search, removable filter chips, and bulk tag editor with mixed checkboxes】 */}

## Saving with privacy mode enabled

Privacy mode is not a blanket ban on saving all visible favorites. It blocks a save when the matching existing item is hidden, when a new item would inherit hidden default tags, or when the edited item would carry a hidden tag. Visible, unrelated items can still be saved. Disable the mode when you need to update those hidden items. Set the hidden tags and activation switch, then **Save**; Cancel keeps the previous state.
