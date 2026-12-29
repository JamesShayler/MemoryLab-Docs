---
title: Pointers
description: Save a way to find a value again after a program restarts, test it, repair it, and know its limits.
---

An address is only good for one run of a program. A **saved pointer** records a
way to reach a value from a fixed place in the program, so that MemoryLab can
often find it again after a restart. See
[why addresses change](/concepts/addresses/#finding-a-value-again) for the idea,
or follow [Your first pointer](/getting-started/first-pointer/) to try it.

Making and following pointers only **reads** the program. Changing or freezing
the value they lead to goes through the same confirmation as in the
[memory editor](/user-guide/memory-editor/).

:::caution[Check a new pointer after a restart]
After a restart a new pointer can show an address and value that look settled but are
wrong. It is marked **Not checked yet** until you confirm the value after a
restart. An update to the program can break even a checked pointer, and a
checked one can read **Not sure right now** when few of its paths work.
:::

## Making a pointer

First find the value, usually with the
[memory scanner](/user-guide/memory-scanner/). Then select **Make pointer** in
one of these places:

| Where | Points to |
| --- | --- |
| A [scan result](/user-guide/memory-scanner/#results) | That address, with the scan's value type |
| A row of the editor's [watchlist](/user-guide/memory-editor/#watchlist) | The watched address |
| Under **Change or freeze** in the [editor](/user-guide/memory-editor/) | The selected address, with the current **Kind of value** |

A panel headed **Make a pointer to** the address opens above the current screen.
It stays there while you switch tabs, until you select **Close**.

- In **Simple** mode the search starts at once.
- In **Advanced** mode, set **Maximum depth** and **Maximum offset** if you wish,
  then select **Search**.

A search can take a few minutes for a large program. It shows progress and has a
**Cancel** button. A cancelled search finds nothing. One scan or pointer search
can run at a time, so wait for a scan pass to finish first.

When it says **Found it**, type a **Name** of up to 64 characters and select
**Save pointer**:

![The Make a pointer panel in Simple mode: Found it. Give it a name and save it, with Score typed as the name and a Save pointer button.](../../../assets/screenshots/pointer-save.png)

MemoryLab keeps only the paths that still lead to the address
at that moment. If none do, nothing is saved: find the value again.

If nothing is found, check that the address is still the right one. In Simple
mode you can select **Search harder (takes longer)**.

### Search limits

A search stops reading after **five minutes**, or after **512 GiB** read in all,
half of that from the program's modules and half from its other memory. It then
keeps the paths it can make from what it had read, so there may be others it
missed. It also has limits on memory and on the number of paths kept. If it
found nothing before reaching a limit, it says **Nothing was found before the
search reached its limit.**

## Checking a pointer

A pointer cannot be checked in the run it was saved in: it leads to the right place
there by definition.

1. Close the program and start it again.
2. Change the value in the program to something recognisable, if you can.
3. In MemoryLab, select the **Pointers** tab.
4. Compare **Value now** with what the program shows. A number can match by
   chance, so change it in the program once more and check that the pointer
   follows.
5. Beside **Not checked yet: is this the right value?**, select one of these:
   - **Yes, it's right**. The pointer keeps only the paths that lead there and is
     marked **Checked after a restart**.
   - **No, it's wrong**. Choose the right one from the other candidates, if it is
     there, or [repair the pointer](#repairing-a-pointer).

The question appears only while the value can be read, since you cannot judge a
value you do not see.

## Not sure right now

A pointer is weak when **fewer than a quarter** of its saved paths lead to the
address shown. The few that do may agree by chance, for example at a game's main
menu, before the value has been loaded.

- A checked pointer then reads **Not sure right now** instead of **Checked after
  a restart**, and in a later run asks **Not sure right now: is this the right
  value?**
- An unchecked one stays **Not checked yet**.

Either way MemoryLab warns that only a few of the saved ways work. First let the
program load the thing you are looking for, for example by opening the saved game
or document. Say yes only once you can see the value in the program: the paths
that do not work now are then **forgotten**. **Change** (or **View/Edit**),
**Watch** and **Freeze** are still offered, so look at the value before you use them.

## The Pointers screen

![The Saved pointers screen in Simple mode. The Score card for practice.exe is marked Checked after a restart and shows the value now and its address, with Change, Watch and Freeze and a Not the right value? line.](../../../assets/screenshots/pointers.png)

**Saved pointers** lists all of them, with those of the process selected in the
[Process Explorer](/user-guide/process-explorer/) first, marked **Chosen
process**. A pointer is matched to a program by its file name. If one copy of it
is running, MemoryLab uses that one. If several are, select one in the Process
Explorer. The values are read again about every 1.5 seconds.

| Control | What it does |
| --- | --- |
| **Change** (Simple) or **View/Edit** (Advanced) | Opens the address in the [memory editor](/user-guide/memory-editor/) |
| **Watch** | Adds it to the editor's watchlist |
| **Freeze** | [Freezes the value](#freezing-what-a-pointer-leads-to) |
| **Yes, it's right** / **No, it's wrong** | [Checks the pointer](#checking-a-pointer) after a restart |
| **Find it with the scanner** | Chooses the program and opens the scanner, to [repair the pointer](#repairing-a-pointer) |
| **Delete**, then **Really delete?** | Removes the saved pointer |

These buttons and **Watch** and **Freeze** appear when more than half of the paths agree on one
address. While the pointer is **Not checked yet**, look at the value before you
change or freeze it: the address may be the wrong one.
Advanced mode also shows the value type, the number of saved paths, how many
work now and how many of those agree, and a box for freezing another value.

![The same card in Advanced mode, adding the value type, 1 path, 1 works now and 1 agrees, a View/Edit button and a Value shown box beside Freeze.](../../../assets/screenshots/pointers-advanced.png)

A saved pointer records the value type but not the length of text. Text is read
up to its terminating zero, and at most 16 bytes are read.

## When the pointer is not sure

One saved pointer usually holds many possible paths. After a restart some of them
may lead elsewhere. MemoryLab settles on an address only when **more than half**
of the paths that resolve lead to it. Otherwise it says **This pointer is not
sure where the value is** and lists up to 10 candidates with their values.

Choose the one that shows the value you can see in the program and select **This
is the right one**. The pointer then keeps only the paths that lead there, which
usually makes it more reliable, and after a restart it also counts as checked. The paths removed cannot be brought back, so be
sure first: change the value and watch which candidate follows.

Agreement is not proof. Many paths can depend on the same coincidence, and then most
of them lead to the same wrong address. If the address shown is wrong, select **No,
it's wrong**, or open **Not the right value?** on a pointer that is already checked,
to see the other candidates and how to repair it.

## Repairing a pointer

If no candidate is right, or it says **Not found right now**:

1. Make sure the program has loaded the thing you are looking for, for example
   that a game or document is open.
2. Select **Find it with the scanner**, scan for the value and select **Make
   pointer** next to it.
3. Under **Is this a value you saved before?**, select **This is** followed by
   its name. This keeps only the saved paths that lead to the new address, and
   needs no search.

If that says the pointer has no way to this value, save it as a new pointer in the
same panel, then delete the old one.

## Freezing what a pointer leads to

On a pointer's card, select **Freeze** and confirm (in Advanced mode you can
first type another value in the **Value shown** box), as for any
[freeze](/user-guide/memory-editor/#freezing-a-value). Freezing keeps putting the
value back. The program can still show its own value for a moment before that.

:::caution
A freeze stays at the address the pointer led to **when you turned it on**. It
does not follow the pointer if the value moves, and then it keeps writing to the
old place. Turn freezes off before the program changes level or screen, loads or
closes. A pointer is never frozen by itself when a program starts.
:::

## Advanced mode

A **path** is a module name, an offset in that module and up to six further
offsets, such as `game.exe+0x1A2B0 → +0x10 → +0x8`. MemoryLab reads the pointer
at the module's offset, adds the first further offset, and so on. The last result
is the value's address. A value that lies inside a module needs no further
offsets.

| Search setting | Choices | Default |
| --- | --- | --- |
| **Maximum depth** | 1 to 6 further offsets | 5 |
| **Maximum offset** | 0 to 65536 bytes for each step | 4096 |

A greater depth or offset finds more, takes longer and finds more paths that only
work by chance. The panel lists up to 100 of the paths found, those with fewer
offsets first. **A limit was reached, so there may be more** is normal for a
large program and is not a problem by itself.

To enter a path you already know, open **Type a path instead**, fill in
**Module**, **Module offset** and **Offsets, in order** (hexadecimal, separated by
spaces or commas), give it a name and select **Save this path**. It is saved only
if it leads to the address at the top of the panel.

## Where pointers are kept

```text
%LOCALAPPDATA%\SHARLAB\MemoryLab\pointers.json
```

The file is for your Windows account only and holds, for each pointer, its name,
the program's file name, the value type, the paths, when it was saved, the start
time of the process it was saved from and whether you have checked it. It holds
no values from the program's memory. At most 500 pointers with 200 paths
each are kept.

MemoryLab skips entries it cannot make sense of, such as one with a value type
it does not know, and keeps the others. Before it next saves, it copies the file
to `pointers.backup.json`. The two copies before that are kept as
`pointers.backup2.json` and `pointers.backup3.json`, and older ones are lost.
These are copies of damaged files only, **not a regular backup**: deleting a
pointer or confirming its value makes none. A file it cannot read at all,
including one over 16 MiB, is reported and left as it is.

## What a pointer cannot do

- It cannot be relied on until you have checked it after a restart, and even then
  an update to the program can break it.
- A value that only ever lives in a function's local variables (on the stack)
  usually has no path to save.
- Programs that move their data around while running, such as those with a
  moving garbage collector, may have no path that lasts.
- Renaming the program's file stops its pointers from matching.
- Pointers cannot be renamed or exported from MemoryLab.
