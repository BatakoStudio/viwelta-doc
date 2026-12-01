---
title: Read aloud
---


## Change the voice or reading speed

1. Start reading with a Read aloud shortcut.
2. Find the playback controls and tap the settings button at their right end. It opens Reading settings.
3. Choose a voice, or move the speed slider, and listen to the result. Changes are saved automatically; there is no separate Save button for these preferences.
4. Use pause/resume to control playback. To stop completely, tap the reading shortcut again.

You can also change these preferences before playback: open Safari's Page Menu → Viwelta → Settings in the feature chooser, then find Read aloud. Voice and speed are shared across sites; changing them is not limited to the article currently open.

{/* 【画像：English playback controls with the rightmost Reading settings button marked, followed by the open voice and speed settings】 */}

## Read from the middle instead of the beginning

1. Stop playback first if it is running.
2. In the article itself, touch and hold text and adjust the selection to the sentence you want. Select within the configured reading area, not a menu or this guide.
3. Tap the reading shortcut. If Read from selection is offered, use it.
4. Listen and check the highlighted passage. For a different article region, use the reading-area selection procedure below.

{/* 【画像：English article with a sentence selected inside the reading area, and the Read from selection control shown separately from Pause and Resume】 */}

## Run another action when reading finishes

1. In the Shortcut panel, open the adjustment icon → Settings → Buttons.
2. Open the reading button's ⋯ → Edit.
3. Set After reading from Do nothing to Run a shortcut.
4. In Shortcut to run, open the selection list and choose the action you prepared, such as a next-page shortcut.
5. Set Wait before the action, then Save. Use ← to return to the panel and test it.

Test the next-page shortcut by itself first. This setting runs it after reading finishes; it does not add an automatic repeat switch to the reading shortcut. See [Scrolling](./scrolling.md) for follow-up target restrictions.

{/* 【画像：English reading-shortcut editor with After reading, Run a shortcut, Shortcut to run, Wait before the action, and Save marked in order】 */}

## Choose the reading area

1. Open the website containing the text.
2. Go to **Shortcut → Settings → Site → Reading area**.
3. Choose the body text. Expand to a larger region if necessary.
4. Check the text preview. Exclude menus and unrelated content where possible.
5. Save the reading area.
6. Add a **Read aloud** shortcut, save it, and tap it to start.

The reading area is shared by pages on this site, so prefer the article body rather than a chapter-specific container. If no unique area can be found, choose a different or larger region.

{/* 【画像：English reading-area picker with a body outline, larger-region button, text preview, and save control】 */}

## Playback controls

Use pause/resume and previous/next block to control playback. To begin from another point, select text inside the configured reading area and use **Read from selection** or the playback control appropriate to its current state. Progress shows the current block and total.

The text being read is selected on the page. Hidden content and form controls are excluded from normal extraction. Ruby annotations are used as readings where available; pronunciation still depends on the voice.

{/* 【画像：English reading controls, highlighted text, block progress, and voice/speed menu】 */}

Tap the reading shortcut itself again to **stop** playback completely. Pause/resume controls preserve the current position instead.

## Voice, speed, and the next action

Choose a voice or **Automatic**, and a speed from **0.5× to 2×**. Voice and speed settings apply across sites. Available voices depend on the device; if a saved voice is unavailable, the automatic voice is used.

In the reading shortcut, **After reading → Run a shortcut** can run a configured action after a **0–60 second** delay. See [Follow-up actions](./scrolling.md) for target requirements.

## When playback stops or cannot start

Safari can require another user gesture after navigation: tap resume when prompted. Stop another speech session if it is using the voice engine. If the text area is empty, missing, or ambiguous, reselect it on the target website. Read aloud requires browser speech-synthesis support; it is not an image-to-text feature.

Reading text is not saved in settings or backups. Available voices and playback behavior depend on your device.

## Selection and paused navigation

When stopped, select text inside the configured region before starting to begin around that sentence rather than at the top. During playback, adjusting a native text selection can pause the old position and continue from the settled selection; if Safari requires a gesture, tap **Read from selection**. Selecting outside the region is not a reading-position request.

Previous/next controls move one reading block. If already paused, they update the position without automatically resuming; use Resume when ready. A block can be shorter than a paragraph because long passages are read in smaller sections. The highlight follows the reading position and can bring it into view.

Closing the panel or changing to a different page stops that page's reading session. A new page must have a valid reading region and may need a new user gesture. Reading shortcuts can select a follow-up action and delay, but do not expose the auto-scroll repeat switch.
