---
title: Memory editor
description: Read memory as bytes and values, change or freeze it with confirmation, undo changes, and what MemoryLab refuses to write.
---

The editor shows the memory of one process and can change it. It writes only
what you have approved in a separate confirmation window: a single change, or a
value to [freeze](#freezing-a-value), which is written again and again until you
turn it off. The one exception is the
[Insert menu](/user-guide/keep-after-closing/#the-insert-menu) of kept values, where
you change them without a further confirmation.

:::danger[Editing can break things]
A wrong change can **crash a program** and can **corrupt its saved files**. Save
your work and **back up save files** first. Do not edit online games or other
software whose rules forbid it: it may be treated as cheating and can get an
account banned. Edit only software you own or are authorised to test.
:::

New to this? Start with
[Your first memory edit](/getting-started/first-memory-edit/).

## Opening the editor

| From | What it opens |
| --- | --- |
| **Change or freeze** (Simple) or **Edit** (Advanced) on a [scan result](/user-guide/memory-scanner/#results) | The scanned process, at that address, with the scan's value type and encoding |
| **Open in memory editor** in the [Process Explorer](/user-guide/process-explorer/) (Advanced) | The selected process, at a block of ordinary writable data, or failing that the program file |
| **View** in the Advanced **Memory regions** table | The start of that region |
| **Change** (Simple) or **View/Edit** (Advanced) on a [saved pointer](/user-guide/pointers/#the-pointers-screen) | The program the pointer belongs to, at the address it leads to |
| The **Editor** tab | The process already in the editor, or the selected one |

The screen is headed with the program's name and process ID. If you select a
different process in the Process Explorer, the editor keeps the one it has and
offers **Show … instead**.

## Simple and Advanced

**Simple** mode shows one part, **Change or freeze**: the value now and its
address, **Kind of value**, **New value**, **Review change**, **Freeze**, and
**Make pointer**, **Watch** and **Find what writes to this**. Until a value has
been chosen it offers **Find a value** instead. The **Watchlist**, **Frozen
values**, **Bookmarks** and **Changes made** parts appear once they hold
something.

![The editor in Simple mode: a warning about changing memory, then the Change or freeze part with the value now, Kind of value, New value, Review change and Freeze, and Make pointer, Watch and Find what writes to this.](../../../assets/screenshots/editor-simple.png)

**Advanced** mode adds the **Memory bytes** part, every value type, **Bookmark**
and **Find what reads this**, and always shows the lists, with **Write history**
in bytes.

## The hex view

The hex view is under **Memory bytes**, in Advanced mode. Each row shows its
starting address, the bytes in hexadecimal and the same bytes as ASCII
characters, with a dot for anything that is not printable ASCII. It shows 16
rows.

![The Memory bytes part: an address box with Go, Previous page, Next page and Bytes per row, then 16 rows of bytes and characters with the words PRACTICE PLAYER ONE readable and four bytes selected. Below, the address is described as private, RW-, can be changed, followed by the bytes read as each number type and as text.](../../../assets/screenshots/editor-hex.png)

- The bytes are read again about every 1.5 seconds. Bytes that differ from the
  previous reading are highlighted.
- `??` marks a byte that cannot be read, for example in unused addresses or a
  guard page.
- **Address** and **Go** jump to a hexadecimal address, with or without `0x`.
- **Previous page** and **Next page** move by 16 rows.
- **Bytes per row** is 8, 16 (the default) or 32.

Click a byte to select it. Shift-click, or <kbd>Shift</kbd> with the arrow keys,
selects up to 256 bytes. See
[keyboard shortcuts](/reference/keyboard-shortcuts/#in-the-hex-view).

Below the table, MemoryLab shows the selected address, its region's type and
protection, whether it **can be changed**, and what the bytes mean as every
integer and floating point type and as **Text** (UTF-8) and **Wide text**
(UTF-16). The two text readings use the selected bytes. The numbers start at the
first selected byte.

## Changing a value

1. Open the value from a scan result or a pointer, or in Advanced mode select
   the first byte to change.
2. Choose the **Kind of value**. Simple mode offers whole number, decimal number
   and text; Advanced mode offers all [value types](/concepts/data-types/),
   including **Byte pattern**. For text, choose **UTF-8** or **UTF-16**.
3. Enter the **New value**, written as for the
   [scanner](/user-guide/memory-scanner/#entering-values).
4. Select **Review change** (in Advanced mode, **Review change at** followed by
   the address). MemoryLab reads the current bytes and shows old against new.
   Nothing is written.
5. Select **Continue to confirmation**, or **Cancel**.
6. In the window **MemoryLab - Confirm memory write**, select **Write to
   memory**. **Cancel** is the default button.

![The Change or freeze part in Advanced mode: Kind of value set to i32, an empty New value box, Review change at the address, Freeze, and Make pointer, Watch, Find what writes to this, Find what reads this and Bookmark.](../../../assets/screenshots/editor-form.png)

![The Check the change part in Simple mode: program practice.exe, address, type Whole number, old value and new value, with Continue to confirmation and Cancel.](../../../assets/screenshots/editor-review.png)

![Windows dialog titled MemoryLab - Confirm memory write. It asks to write 4 bytes, shows the address, current value 5000, new value 9999, their bytes, the process practice.exe and its path C:\Dev\demo\practice.exe, warns that the process may misbehave, and offers Write to memory and Cancel, with Cancel as the default.](../../../assets/screenshots/editor-confirm.png)

The confirmation window belongs to the desktop app, not to the page you were
typing in. It shows the number of bytes, the process ID, the address, the
current and new values and their bytes, and the program's name and full path as
Windows reports them. It warns you if the address is inside a loaded program or
library (**image** memory). Only one change can wait for confirmation at a time.

A change is 1 to 256 bytes and covers exactly as many bytes as the new value
takes:

- A number replaces as many bytes as its type has, even if you selected fewer.
  The panel says so when more bytes are affected than you selected.
- Text **shorter than your selection** is followed by zero bytes to the end of
  the selection.
- Text longer than the selection overwrites the bytes after it. MemoryLab does
  not add a terminating zero.

The confirmation window reads text as UTF-8, so a UTF-16 change can look odd
there. Check the bytes.

### What the result means

| Message | Meaning |
| --- | --- |
| **Written, and confirmed by reading it back.** | The new bytes were there just after writing. |
| **The bytes were sent, but reading them back did not show the new value.** | The program may have changed it again at once. |
| **Only … of … bytes were written.** | The program may hold a damaged value. Check it, or undo. |
| **You did not confirm the change** | You cancelled. Nothing was written. |
| **The change was refused and nothing was written** | See [what is refused](#what-is-refused-and-why). |
| **The value changed before it could be written** | Nothing was written. Select **Read again** to review against the new value. |
| **The outcome is unknown** | No usable reply arrived: the change may or may not have been made. MemoryLab does not send it again. Check the value first. |

MemoryLab compares the current bytes with the ones you reviewed just before
writing. This is **not atomic**: the program keeps running and can change the
value in between.

A change is written once. If the program updates the number afterwards, your
change is replaced. To keep putting a value back, freeze it.

## Freezing a value

**Freeze** is a toggle button. While it is on, MemoryLab checks the address about
every 10 milliseconds and writes your value back whenever it differs. This does
not stop the program writing there, and it changes no code and no memory
protection.

:::caution[What freezing cannot do]
- The program **can still show its own value for a moment** before MemoryLab puts
  yours back. It may also use its own value in that moment.
- The address may hold only a **copy** of the value. The program then keeps its
  real value elsewhere, and what you see **snaps back** although the frozen
  address still holds yours.
- If the program stops using a frozen address and **reuses that memory** for
  something else, the freeze **keeps writing there** and can corrupt data or
  crash the program. **Turn freezes off before the program changes level or
  screen**, loads or saves.
:::

### Turning a freeze on

At the selected address:

1. Choose the **Kind of value** and enter the **New value**.
2. Select **Freeze**, beside **Review change**.

On a watchlist row:

1. Select **Freeze** on that row to freeze what it shows.
2. In Advanced mode you can first type another value in the box marked **Value
   shown**.

Either way, a window titled **MemoryLab - Confirm memory write** opens. It asks
whether to **keep writing** to the process and shows the address, the value to
keep and the program. Select **Freeze value**; **Cancel** is the default. There
is no review step first. Every freeze is confirmed separately, also when you
turn the same one on again.

A frozen value is at most **16 bytes**, and at most **16 values** can be frozen
at once. Two freezes cannot cover the same byte. The same
[memory and processes are refused](#what-is-refused-and-why) as for a change.
Text shorter than the selection, or than the watched text, is followed by zero
bytes.

### While values are frozen

![The editor in Simple mode while a value is frozen: a bar reading 1 value frozen with Stop all, Freeze shown as pressed, and Frozen values and Changes made parts below.](../../../assets/screenshots/editor-frozen.png)

![Windows dialog titled MemoryLab - Confirm memory write asking to keep writing 4 bytes: the address, the value to keep, the process and its path, with Freeze value and Cancel, Cancel being the default.](../../../assets/screenshots/freeze-confirm.png)

A banner above every view says how many values are frozen, with **Stop all**.
Outside the editor it also offers **Show frozen values**.

The editor's **Frozen values** list shows the program, address, type and value of
each freeze (text is shown as its bytes), and how many times the value was put
back. A change, including an undo, that overlaps a frozen value is refused: turn
the freeze off first.

### Turning a freeze off

Select **Freeze** again, **Stop** in the **Frozen values** list, or **Stop all**.
No confirmation is needed. The value stays as it was last written until the
program changes it: turning a freeze off does not restore the earlier value.

All freezes also end when you close MemoryLab, when the interface reloads, and
when the engine stops or is restarted. They are not saved. To keep frozen values
in the program after MemoryLab closes, use
[Keep after closing](/user-guide/keep-after-closing/).

If the MemoryLab window's page stops responding, MemoryLab also ends all freezes
and withdraws a change or freeze that is waiting for confirmation. The system
component that shows the page reports this only while you try to use it, so a
hung window that you leave alone keeps freezing. To be certain nothing is being
written, close MemoryLab, and release any
[kept values](/user-guide/keep-after-closing/#release-values).

A freeze stops by itself if the program exits, or if the address can no longer be
read or written. It stays in the list with **Freeze stopped** and the reason
until you select **Clear**, and it never resumes. It cannot tell that memory has
been reused for something else while it stays writable.

## Watchlist

The watchlist shows values that update while the editor is open. Add to it with
**Watch** on a scan result (Advanced), or **Watch** under **Change or freeze**,
which uses the current **Kind of value**. It holds up to 100 entries. Each can have a label, and
has **Show** and **Remove**. A value longer than 16 bytes shows its beginning.
**unavailable** means it cannot be read, for example because the program has
exited.

**Make pointer** on a row, or under **Change or freeze**, starts saving a
[pointer](/user-guide/pointers/) to that address.

## Find what writes to this

**Find what writes to this**, under **Change or freeze** and, in Advanced mode,
on each watchlist entry, attaches the [debugger](/user-guide/debugger/#find-what-writes-to-this)
after you confirm it, and lists the instructions that change the value.

## Bookmarks

In Advanced mode, **Bookmark** remembers the selected address so that you can
return to it with **Show**.

:::note
The watchlist and bookmarks last **only until you close MemoryLab**, unless you
save them in a [workspace](/user-guide/workspaces/). Addresses usually change
when the program restarts, so a loaded one from an earlier run is marked
[possibly stale](/user-guide/workspaces/#possibly-stale-addresses). To keep hold
of a value between runs, [save a pointer](/user-guide/pointers/).
:::

## History and undo

**Changes made** (Simple) or **Write history** (Advanced) lists the changes made in this session, newest first, up to
200: the time, program, address, old and new values (bytes in Advanced mode),
and the outcome
(`written`, `unverified`, `partial` or `failed`). Cancelled and refused changes
are not listed, and neither are [freezes](#freezing-a-value), so **Undo** does
not apply to them.

![The Changes made part with one row: time, program, address, old value and new value, written, and Undo.](../../../assets/screenshots/editor-history.png)

**Undo** prepares a new write that puts the old bytes back. You review and
confirm it like any other change, and it is refused if the memory is no longer
writable. If the value has changed since your write, the panel says so before
you continue. Undo restores bytes only: it cannot undo a crash, a saved file or
anything the program did with the changed value.

Undo is available only for changes made from this window to a program that is
still running. The history starts again when MemoryLab closes, or if the engine
is restarted.

## What is refused and why

| Refused | Why |
| --- | --- |
| Read-only memory and code, including anything executable | Changing instructions is a different and far riskier job. MemoryLab never changes a page's protection. |
| Mapped memory (a file, or memory shared with other programs) | The change could alter a file on disk or affect other programs. |
| Guard pages, reserved or free addresses | There is no ordinary data there. |
| A range that crosses the end of its memory region | The whole change must lie in one region. |
| More than 256 bytes at once | Keeps each change small enough to check. |
| MemoryLab's own processes | It does not edit itself. |
| Protected or elevated processes | Windows does not let a normally started program open them. |
| A process that exited, or whose ID now belongs to another | The address would mean nothing. |
| A value that is no longer what you reviewed | You would be overwriting something you have not seen. |
| A write, or the start of a freeze, that cannot be recorded in the log | Both must leave a record. |
| A change that overlaps a frozen value | The freeze would overwrite it. Turn the freeze off first. |
| A change or freeze that overlaps a [kept value](/user-guide/keep-after-closing/) | The kept value would overwrite it. Release it first. |
| A freeze of more than 16 bytes, a seventeenth active freeze, or one that overlaps another | Limits how much is written repeatedly. |

Ordinary data is what remains: committed **private** or **image** memory that is
plain read-write (`RW-`) or copy-on-write (`RC-`). See
[Memory regions](/concepts/memory-regions/). Image memory is allowed, with a
warning.

MemoryLab itself **refuses to run as administrator**, so that it cannot reach
processes your account normally cannot. This also applies if Windows runs all
your programs with administrator rights, as with the built-in Administrator
account or with User Account Control turned off.

## The write log

Every write that passes the checks and is about to be made is recorded in:

```text
%LOCALAPPDATA%\SHARLAB\MemoryLab\logs\writes.jsonl
```

Each line is one JSON object. There is one line before the write (`"event":
"begin"`) and one with the outcome (`"event": "end"`).

| Field | Contents |
| --- | --- |
| `time` | Unix time in milliseconds |
| `event` | `begin` or `end` |
| `engine`, `write` | The engine's process ID and a counter, which pair the two lines |
| `pid`, `startTime`, `name`, `path` | The target process |
| `address` | Where the write was made |
| `previous`, `bytes` | The bytes before, and the bytes to write |
| `written`, `readBack`, `outcome` | Only on the `end` line |

A `begin` line without an `end` line means the outcome was not recorded.

A freeze adds a `freeze` line when it starts and an `unfreeze` line when it
stops. Both have `time`, `engine`, the target process fields, `address`, `bytes`
(the frozen value) and `freeze` (its number); the `unfreeze` line adds `reason`
and `rewrites`. **The individual rewrites are not logged**, and there is no
`unfreeze` line if the engine is killed.

[Keeping values](/user-guide/keep-after-closing/) adds a `keep` line for each value
before the library is loaded, a `release` line when one is released and a
`menu-set` line when one is changed in the Insert menu. What the kept library
puts back is not logged.

:::caution
The log holds bytes copied from the programs you edit, which can be personal
data, and their file paths. It is not encrypted and MemoryLab never deletes or
trims it. You can delete it while MemoryLab is closed.
:::

## When the program exits

The editor says the program has exited, and its addresses no longer mean
anything. Select it again in the Process Explorer once it is running.
