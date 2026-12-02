---
title: Domains and site migration
---

Use domain linking when the same website changes its address or uses several domains. Registered domains share shortcuts, favorites, and site settings. Old domains and saved URLs are retained; this is not a bulk rewrite of every saved URL.

## Carry your saved setup to a new address

1. Open Favorites → adjustment icon → Settings under All sites → Registered sites.
2. Find the site and tap its chain-link-shaped Domains control. Check the currently linked addresses before adding another one.
3. Enter the new website address, or choose a registered site. Select which site's settings/layout to keep as the base.
4. Review the merge confirmation and register the addresses as the same site. Wait for the backup and change to complete.
5. Review Opening domain, then open the site from Registered sites and check its shortcuts and favorites. Saved favorite URLs are retained rather than all being rewritten.

To separate an address later, use its unlink action in Domains and review the confirmation. Favorites remain with the domains in their saved URLs; shortcuts and settings are copied to both sides. To handle a detected migration, open the proposal and verify the destination before confirming.

{/* 【画像：English Favorites Registered sites row's Domains control, linked addresses and settings/layout base choice, merge confirmation, and Opening domain after completion】 */}

## Link domains manually

1. Open the site's **Domains** settings, available from site management controls.
2. Enter another website address, such as `https://example.com`, without a page path, or select an existing registered site.
3. Review the settings and layout to use as the base.
4. Confirm **Register as the same site**.

When joining sites with saved data, both favorites and shortcuts are kept. Site settings and layout come from the selected base. A backup is created before the change. If another tab changes domain settings, reopen the editor before saving.

{/* 【画像：English domain settings with linked domains, base settings/layout selection, and merge confirmation】 */}

## Opening domain and automatic following

Choose the **Opening domain** used when opening a site from the registered-sites list. Enable **Follow domain changes automatically** to carry settings over when a redirect from a favorite or registered site can be verified. If it cannot be safely confirmed, review the proposed migration first.

Use **Check domain changes** for a manual connection check, and inspect the last check and detected destination. Turning off domain-change checking disables checks, warnings, and automatic following for that group; manual domain management remains available.

A destination that already has saved data, a disabled automatic-follow setting, or a failed backup can require review before migration. Confirm that the destination is the website you intended. Dismiss a proposal if you do not want to apply it.

{/* 【画像：English domain-change review with old/new domain, last check, detected status, and confirm/dismiss actions】 */}

## Unlink a domain

Review the confirmation before unlinking. Shortcuts and settings are copied to both sites; favorites remain with their saved URL's domain. This changes how data is grouped, so create a manual backup before reorganizing several sites. Hidden-element choices are saved separately for each website address.

## Registered sites in Favorites settings

Open the shared Favorites settings and select **Registered sites**. Each row shows the site name/opening domain, favorite count, and domain count. Its controls let you open that site's favorites in Safari, edit favorite naming/matching settings remotely, open shortcut settings, manage domains, or delete that site's favorites after confirmation. Deleting favorites here is separate from deleting site shortcuts in the shortcut manager.

On entering this list, eligible sites' domain connections are checked when needed. The list's **Check domain changes** control checks them again; each row can show checking, error, migration-needed, or migrated badges. Open Domains to inspect the route and timestamp. Reviewing a completed migration acknowledges its notice; dismissing a pending proposal does not itself unlink the existing domain group.

Automatic migration applies to verified navigation started from favorites/registered sites, not every unrelated website redirect. Opening domain selects the site's entry address; it does not mean every saved favorite URL is rewritten. When linking, choose the settings/layout base before saving, and keep any required backup operation successful.

{/* 【画像：English Favorites settings Registered sites tab showing favorite/domain counts, both settings buttons, delete, and the list-wide domain-check control】 */}

## Availability

This is a [Premium feature](./premium.md).
