---
title: Scrolling and follow-up actions
---


## Create or edit a scroll button

Open Safari's Page Menu → Viwelta → Shortcut → adjustment icon → Settings under the site's address → Buttons. To create one, choose Add shortcut and the Scroll action. To change one, open that button's ⋯ → Edit. Choose the direction and mode, Save, then use ← to return to the panel and test it. For auto scroll, start on a page with room to move in the chosen direction.

{/* 【画像：English Buttons tab leading through Add shortcut or ⋯ → Edit to the scroll direction and mode controls, with Save and the return control marked】 */}

## Scroll by distance

Create a **Scroll** shortcut. Choose Up or Down, select **By distance**, and set a distance from **0.25 to 3 screens**. One screen is the visible page height. Save, then tap the button to move by that distance.

## Auto scroll

Choose **Auto scroll** instead of By distance. Set the direction and speed (**20–300 px/s**), then save. Tap the shortcut to start; tap it again to stop. Manual page scrolling and other manual input also interrupt the sequence.

{/* 【画像：English scroll shortcut settings showing mode, direction, distance, and automatic speed】 */}

## Run another shortcut afterward

Auto scroll can run another registered shortcut when it reaches the page edge. For example, scroll down, wait for you to finish reading, then run a next-page button.

1. Add and configure the next-page shortcut first.
2. Open the auto-scroll button’s **⋯ → Edit** in the Buttons tab.
3. Open **After scrolling** and change **Do nothing** to **Run a shortcut**.
4. Open the selection list under **Shortcut to run** and choose your next-page button.
5. Set **Wait before the action**. Zero runs it immediately.
6. To continue across pages, enable **Resume auto scroll after the action**.
7. **Save**, return to the panel with **←**, and test on a short page before using it for longer reading.

{/* 【画像：English follow-up action settings showing target shortcut, wait time, and repeat switch】 */}

During a countdown or while waiting for the next page, tap to stop. Manual input stops the repeated sequence. Repetition also stops if the next page cannot be confirmed.

Read-aloud shortcuts are not selectable as follow-up targets. Follow-up targets must exist, be configured, and be usable within scope. Circular action chains are rejected. If you delete or change the target, review the source shortcut too. A failed or unsupported next-page button cannot be fixed by enabling repeat.

[Read aloud](./read-aloud.md) also supports a delayed follow-up shortcut after reading finishes. Configure that on the reading shortcut separately.

## Interruption and repeated navigation

Escape stops auto scroll and pending follow-up countdowns. Switching tabs or hiding the page also stops the active sequence; returning to the tab does not restart it. Opening an editor/settings view stops scrolling as well. Repeating continues only after its configured next-page action. After an ordinary reload or another navigation, tap the shortcut to start again.

For a follow-up action to run, its button must still be configured and available on the page. Read-aloud shortcuts cannot be follow-up targets. A growing page can require more scrolling before the edge action runs. For distance scrolling, rapid repeated taps accumulate movement; the actual distance remains bounded by the page's ends.
