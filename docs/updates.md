---
title: Check for new content
---


Viwelta checks whether a saved reading page now has a next page. It does not compare every change in a website, send push notifications, or promise checks at an exact clock time. Automatic checks run while Safari is being used, after the configured interval has elapsed.

## Configure detection for a site

Open **Shortcut → Settings → Site** and configure one of these methods:

- **Next action:** select the shortcut representing the next-page action and configure its target.
- **List order:** choose the list region and an example page link within it, then select Newest first or Oldest first. For a dropdown, its options are used automatically. Check the current/next-page result.

【画像：English site detection settings comparing Next action with List order, including region, item, and ordering controls】

## Select favorites to check

1. In Favorites settings, open **New content checks**.
2. Select target tags, the interval (**7, 14, or 30 days**), and the tag to add for new content. Save.
3. In each favorite's details, choose **Follow target tags**, **Include**, or **Exclude**.
4. Read to a page with no next page and save that page to the favorite. This puts it in the waiting state.

【画像：English New content checks settings with target tags, interval, new-content tag, and per-favorite override】

## Understand the states

| State | What to do |
|---|---|
| Waiting for updates | Automatic checks are queued; no action is needed |
| New content | Find it using the configured new-content tag |
| Opened | Read to the end and save a page with no next page to resume checks |
| Next page available | Excluded from automatic checks because there is already more to read |
| Cannot determine | Review the detection settings and saved page |
| Excluded | Check tags and the favorite's override if you want to include it |

Opening new content removes its new-content marker. Opening alone does not restart checks. **Save the latest page with no next page** when you finish reading.

## Check now versus recheck

**Check for new content** checks waiting items immediately without waiting for the interval, and applies the new-content tag when appropriate. **Recheck** reviews changed detection settings, missing results, and retrieval errors regardless of the display filter; it does **not** add the new-content tag.

The detection-status view groups Needs action, Waiting, and Excluded items and shows reports, last/next checks, progress, and results. Stop requests end after the current request; interrupted jobs can be started again. Use each item's suggested action to open shortcut settings, retry retrieval, review the page, or save it again.

【画像：English detection-status screen with filters, reason, suggested action, progress, Check now, and Recheck controls】

## Unsupported sites and errors

Checks run without opening the saved page in a tab. Pages that require sign-in or load their list only after opening may not support checks, even if you can read them normally in Safari.

If the target is missing or unclear, the list has changed, or the connection fails, Viwelta shows the reason rather than assuming there is new content. Some sites cannot be checked merely by choosing the same target again. See [Troubleshooting](./troubleshooting.md).

## Save the detection settings explicitly

For **Next action**, only configured page-element shortcuts appear as targets; a Go to path, scroll, favorite, or reading button is not a next-link detector. Choosing the next shortcut saves that selection. For **List order**, choose the region first, confirm it, then choose one item inside that region (or use the dropdown options), set the order, and save the site detection settings. Confirming a picked element and saving the complete detection settings are separate steps. Cancel discards pending detection changes.

The status view's display filter does not define which favorites are eligible. Eligibility comes from target tags, the per-favorite override, and the saved reading state. A manual new-content check can skip entries that changed, became ineligible, or are being checked elsewhere. Read the checked/new/needs-action/skipped counts rather than assuming every displayed item was queried.

When a method changes, use Recheck to verify the saved pages, then follow the status-specific advice. Where the selected list item was not recorded or is no longer present, open the saved page and save it again after reviewing the region and order. Changing the interval does not change which sites support checks.
