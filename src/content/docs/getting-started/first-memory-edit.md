---
title: Your first memory edit
description: Change the score of your own practice program with MemoryLab, check the result and undo it.
---

In this tutorial you change one number in the memory of a program you wrote
yourself, and then put it back.

:::danger[Editing can break things]
Changing memory can **crash a program** and can **corrupt its saved files**,
for example if it saves the changed value or one that depends on it. Save your
work and **back up any save files** before you edit anything that matters.
Never edit an online game: it may be treated as cheating and can get your
account banned. Here you only use a tiny practice program that saves nothing.
:::

You need the practice program from
[Your first memory scan](/getting-started/first-memory-scan/). Do that tutorial
first: you use its program, `practice.exe`, and the same steps to find the
score.

## 1. Find the score

1. Run `.\practice.exe` and leave it running.
2. Start MemoryLab **normally**, not as administrator.
3. Select `practice.exe` and then **Find a value in this program**.
4. Scan for the score on screen, such as `5000`. Change the score in the
   program and narrow down until one result is left.

An address is only good for the current run of the program, so find it again if
you have restarted `practice.exe`.

## 2. Open it in the editor

Select **Change or freeze** on the result's row.

The **Editor** screen opens, headed **practice.exe** with its process ID. Under
**Change or freeze**, **Value now** shows the score and its address.

## 3. Prepare the change

1. Under **Kind of value**, keep **Whole number**.
2. In **New value**, type `9999`.
3. Select **Review change**.

![The editor in Simple mode: a warning about changing memory, then the Change or freeze part with the value now 5000 at its address, Kind of value set to Whole number, 9999 typed as the new value, Review change and Freeze buttons, and Make pointer, Watch and Find what writes to this below.](../../../assets/screenshots/editor-simple.png)

A part headed **Check the change** shows the program, the address, the old value
and the new one. Nothing has been written yet. Check that the program is
`practice.exe` and that the old value is your score.

![The Check the change part: program practice.exe, the address, type Whole number, old value 5000 and new value 9999. It says nothing has been written and offers Continue to confirmation and Cancel.](../../../assets/screenshots/editor-review.png)

## 4. Confirm it

1. Select **Continue to confirmation**.
2. A separate window titled **MemoryLab - Confirm memory write** opens. It names
   the process and its path, the address, and the current and new values.
3. Select **Write to memory**. **Cancel** is the default, so pressing
   <kbd>Enter</kbd> straight away writes nothing.

![Windows dialog titled MemoryLab - Confirm memory write. It asks to write 4 bytes, shows the address, current value 5000, new value 9999, their bytes, the process practice.exe and its path C:\\Dev\\demo\\practice.exe, warns that the process may misbehave, and offers Write to memory and Cancel, with Cancel as the default.](../../../assets/screenshots/editor-confirm.png)

The part, now headed **Result of the change**, says **Written, and confirmed by
reading it back.** Select **Close**.

## 5. See the result

Click in the practice program and press <kbd>Enter</kbd> without typing
anything. It prints the score again:

```text
Score: 9999  (type a new score, then press Enter)
```

## 6. Undo it

1. In MemoryLab, find your change under **Changes made**, on the same screen.
2. Select **Undo** on that row.
3. Check the change, continue, and confirm in the window as before. Undo is a new
   write, so it asks again.
4. Press <kbd>Enter</kbd> in the practice program. The old score is back.

![The Changes made part with one row: the time, practice.exe and its process ID, the address, 5000 changed to 9999, written, and an Undo link.](../../../assets/screenshots/editor-history.png)

## If it does not work

- **"The value changed before it could be written":** the program changed the
  score between your review and the write. Select **Read again** and try again.
- **"This memory cannot be changed":** you are not looking at the score. Go back
  to the scanner and use **Change or freeze** on your result.
- **The score does not change:** you may have edited a different copy of the
  number. Undo, then narrow the scan further.

Next: the [memory editor guide](/user-guide/memory-editor/) describes freezing,
the watchlist, the hex view and everything MemoryLab refuses to do. Or continue
with [Your first pointer](/getting-started/first-pointer/), to find a value again
after a restart.
