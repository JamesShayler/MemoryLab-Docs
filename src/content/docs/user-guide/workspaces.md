---
title: Workspaces
description: Save the watchlist, bookmarks, notes and pointers of a program, load them in a later session, and check addresses that may be stale.
---

A **workspace** keeps what you were working on for one program until the next
session: its watchlist, bookmarks, notes and references to
[saved pointers](/user-guide/pointers/). Without it, the watchlist and bookmarks
are lost when MemoryLab closes.

Saving and loading a workspace only reads and writes a file of MemoryLab's own.
It opens no process, so loading cannot change or freeze anything.

:::caution[Nothing is saved by itself]
MemoryLab does not save a workspace automatically and does not warn you when you
close it. Changes to the watchlist, bookmarks or notes that you have not saved
are lost.
:::

## Saving

1. Select the program in the [Process Explorer](/user-guide/process-explorer/).
2. Select the **Workspace** tab. The heading reads **Workspace for**
   followed by the program's name.
3. Type any **Notes** you want to keep.
4. Select **Save**.

![The Workspace screen in Simple mode for practice.exe: Saved for this program with the time, 1 watched, 1 bookmarked, 1 pointer and a Save button, and a Notes box below.](../../../assets/screenshots/workspace.png)

**Save** stores the watchlist and bookmarks that belong to this program, the
notes and the pointers. It replaces what was saved for the program before, so
an entry you removed from a list is removed from the workspace too.

## Loading

In a later session, start the program, select it, and open **Workspace**. It
says when the workspace was saved and how much it holds. Select **Load**.

Loading adds the saved entries to the watchlist and bookmarks, for the program
you selected. Entries already open for a running program are kept. Notes you
typed before loading are kept after the saved ones. The watchlist holds 100
entries, and MemoryLab says if some saved ones did not fit.

A saved workspace that you have not loaded is shown read-only, and **Load**
takes the place of **Save**, so that you do not overwrite something you have not
seen.

Pointers are not "loaded" into anything: they are always in the
[Pointers screen](/user-guide/pointers/#the-pointers-screen). The workspace only
records which ones belong with it. It stores a pointer's identity and name, not
its paths, so deleting a pointer is not undone by a workspace.

## Possibly stale addresses

A plain address is only known to be right in the run of the program it was
[taken from](/concepts/addresses/#why-addresses-change). If you load it into a
later run, the watchlist or bookmark row is marked **Possibly stale: saved
before the program restarted.** It usually holds something else by now, although
a value may still be shown.

While a row is marked:

- its **Freeze** and **Make pointer** are off;
- **Show** opens the editor at the address, with a warning;
- **It is still right** removes the mark, and the address then counts as taken
  from the current run.

Select **It is still right** only after checking that the address really holds
what you saved it for.

:::caution
The mark protects the row, not the address. The editor's other controls
work there as anywhere else. A change or freeze still asks you to confirm,
so read the values in that window carefully.
:::

For a value that moves between runs, [save a pointer](/user-guide/pointers/)
instead. An address saved again while still marked stays marked.

## Simple and Advanced mode

**Simple** mode shows **Load** or **Save** and the notes. All saved pointers of
the program go with the workspace (up to 50).

**Advanced** mode also has:

![The Workspace screen in Advanced mode, adding Delete saved workspace, Show watchlist and bookmarks, Show pointers, Pointers to keep with it with Score ticked, and All saved workspaces listing practice.exe.](../../../assets/screenshots/workspace-advanced.png)

| Control | What it does |
| --- | --- |
| **Pointers to keep with it** | A box for each pointer, to choose which go with the workspace |
| **Replace it with what is open now** | Saves over a workspace you have not loaded. If you typed no notes, the saved notes are kept. |
| **Delete saved workspace** | Removes it from the file. What is on screen stays. |
| **All saved workspaces** | Lists every program's workspace, each with a delete button |
| **Show watchlist and bookmarks**, **Show pointers** | Opens the editor or the Pointers screen |

Replacing and deleting take a second selection.

## What is kept, and limits

There is one workspace for each program, matched by its **file name**, ignoring
case. Two different programs with the same file name share one, and renaming a
program loses the match.

| Item | Limit |
| --- | --- |
| Saved workspaces | 100 programs |
| Watched values | 100 |
| Bookmarks | 200 |
| Pointer references | 50 |
| Notes | 4000 characters |
| Label of an entry | 80 characters |

One save is also limited to 64 KiB, so long notes and labels together with full
lists may not fit. MemoryLab says so and saves nothing.

Memory values, freezes and frozen values are never saved.

## The file

```text
%LOCALAPPDATA%\SHARLAB\MemoryLab\workspaces.json
```

The file is for your Windows account only and is not encrypted. It holds program
file names, addresses, labels, your notes, the names of pointers and when each
workspace was saved. Do not put passwords or other secrets in the notes.

MemoryLab skips entries it cannot make sense of, and copies the file to
`workspaces.backup.json` before it next changes it. There is one backup, which a
later such copy replaces. A file it cannot read at all is reported and left as
it is. If two MemoryLab windows save the same program, the last save wins.

There is no export or import.
