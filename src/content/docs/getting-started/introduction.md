---
title: Introduction
description: What MemoryLab is, what works today and what is planned.
---

SHARLAB MemoryLab is an app for Windows 10 and 11 (x64) for application
development, debugging, research and authorised testing.

## What works today

Version 0.1.1 is a pre-release. It provides a Process Explorer, a memory scanner,
a memory editor, saved pointers, a debugger, workspaces and a Monitor:

- a list of running processes with search;
- each process's location and memory in use;
- in Advanced mode, sorting, architecture, threads, memory regions, loaded
  modules and the hex view;
- Simple and Advanced modes, and light and dark themes;
- inline explanations and a short tour;
- [searching a process's memory](/user-guide/memory-scanner/) for numbers, text
  and byte patterns, and narrowing the matches;
- [viewing and changing memory](/user-guide/memory-editor/), with a watchlist,
  bookmarks and undo;
- [freezing a value](/user-guide/memory-editor/#freezing-a-value), so that it is
  written back until you turn the freeze off;
- [keeping frozen values after MemoryLab closes](/user-guide/keep-after-closing/),
  with a menu in the program on <kbd>Insert</kbd>;
- [saved pointers](/user-guide/pointers/), which can find a value again after a
  program restarts;
- [a debugger](/user-guide/debugger/) that finds what writes to a value and can
  switch that instruction off (new, and never tried on a real game);
- [workspaces](/user-guide/workspaces/), which keep a program's watchlist,
  bookmarks, notes and pointers for a later session;
- [a Monitor](/user-guide/runtime-tools/) of a program's CPU, memory, handles,
  threads and loaded DLLs.

Exploring, scanning, following pointers and monitoring change nothing in other programs. MemoryLab writes to another program only
after you confirm a change, a freeze or keeping values, or a breakpoint or a
switched-off instruction in the debugger. Attaching the debugger is also
confirmed. A confirmed freeze keeps writing until you turn it off. Keeping
values loads a small library into the program, which keeps writing after
MemoryLab closes; changes you make in its Insert menu are not confirmed again.

:::caution
Changing memory can crash a program or corrupt its saved files, and in online
games it may be treated as cheating. Back up first.
:::

## What is planned

The plugin API is **not implemented**. No release date is promised for it.

## Availability

MemoryLab 0.1.1 is available as a preview from the
[release page](https://github.com/JamesShayler/MemoryLab-Docs/releases/tag/v0.1.1),
as an installer or a portable zip. The files are not signed, so Windows
SmartScreen will warn you; see
[Installing MemoryLab](/getting-started/install/). The source code is not public.

## Responsible use

Inspect only software you own or have permission to test. MemoryLab has no
anti-cheat bypass and no stealth features, and Windows access restrictions
apply to it like to any other program.

## Where to go next

The tutorials in this section are written for beginners and are best read in
order. For exact behaviour, see the [Reference](/reference/error-codes/)
and [Developer](/developer/architecture/) sections.
