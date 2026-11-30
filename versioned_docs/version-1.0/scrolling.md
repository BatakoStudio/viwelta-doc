---
title: Scrolling and follow-up actions
---


## Scroll by distance

Create a **Scroll** shortcut. Choose Up or Down, select **By distance**, and set a distance from **0.25 to 3 screens**. One screen is the visible page height. Save, then tap the button to move by that distance.

## Auto scroll

Choose **Auto scroll** instead of By distance. Set the direction and speed (**20–300 px/s**), then save. Tap the shortcut to start; tap it again to stop. Manual page scrolling and other manual input also interrupt the sequence.

【画像：English scroll shortcut settings showing mode, direction, distance, and automatic speed】

## Run another shortcut afterward

Auto scroll can run another registered shortcut when it reaches the page edge. For example, scroll down, wait for you to finish reading, then run a next-page button.

1. Add and configure the next-page shortcut first.
2. Edit the auto-scroll shortcut and set **After scrolling → Run a shortcut**.
3. Select the shortcut to run.
4. Set the wait from **0 to 60 seconds**. Zero runs it immediately.
5. To continue across pages, enable **Resume auto scroll after the action**.
6. Save and test on a short page before using it for longer reading.

【画像：English follow-up action settings showing target shortcut, wait time, and repeat switch】

During a countdown or while waiting for the next page, tap to stop. Manual input stops the repeated sequence. Repetition also stops if the next page cannot be confirmed.

Read-aloud shortcuts are not selectable as follow-up targets. Follow-up targets must exist, be configured, and be usable within scope. Circular action chains are rejected. If you delete or change the target, review the source shortcut too. A failed or unsupported next-page button cannot be fixed by enabling repeat.

[Read aloud](./read-aloud.md) also supports a delayed follow-up shortcut after reading finishes. Configure that on the reading shortcut separately.

## Interruption and repeated navigation

Escape stops auto scroll and pending follow-up countdowns. Switching tabs or hiding the page also stops the active sequence; returning to the tab does not restart it. Opening an editor/settings view stops scrolling as well. Repeating continues only after its configured next-page action. After an ordinary reload or another navigation, tap the shortcut to start again.

For a follow-up action to run, its button must still be configured and available on the page. Read-aloud shortcuts cannot be follow-up targets. A growing page can require more scrolling before the edge action runs. For distance scrolling, rapid repeated taps accumulate movement; the actual distance remains bounded by the page's ends.
