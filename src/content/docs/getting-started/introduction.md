---
title: Introduction
description: What MemoryLab is, what works today and what is planned.
---

SHARLAB MemoryLab is an app for Windows 10 and 11 (x64) for application
development, debugging, research and authorised testing.

## What works today

Version 0.1.0 is a pre-release. It provides a Process Explorer, a memory scanner,
a memory editor, saved pointers, workspaces and a Monitor:

- a list of running processes with search;
- each process's location, architecture, memory in use and thread count;
- in Advanced mode, sorting, memory regions and loaded modules;
- Simple and Advanced modes, and light and dark themes;
- inline explanations and a short tour;
- [searching a process's memory](/user-guide/memory-scanner/) for numbers, text
  and byte patterns, and narrowing the matches;
- [viewing and changing memory](/user-guide/memory-editor/), with a watchlist,
  bookmarks and undo;
- [freezing a value](/user-guide/memory-editor/#freezing-a-value), so that it is
  written back until you turn the freeze off;
- [saved pointers](/user-guide/pointers/), which can find a value again after a
  program restarts;
- [workspaces](/user-guide/workspaces/), which keep a program's watchlist,
  bookmarks, notes and pointers for a later session;
- [a Monitor](/user-guide/runtime-tools/) of a program's CPU, memory, handles,
  threads and loaded DLLs.

Exploring, scanning, following pointers and monitoring change nothing in other programs. MemoryLab writes to another program only
after you confirm a change or a freeze in the editor. A confirmed freeze keeps
writing until you turn it off.

:::caution
Changing memory can crash a program or corrupt its saved files, and in online
games it may be treated as cheating. Back up first.
:::

## What is planned

These are **not implemented**:

- debugger
- plugin API

No release dates are promised for them.

## Availability

There are no downloads or installers, and the source code is not yet publicly
available. The [installation](/getting-started/installation/) tutorial applies
if you already have a copy of the source.

## Responsible use

Inspect only software you own or have permission to test. MemoryLab has no
anti-cheat bypass and no stealth features, and Windows access restrictions
apply to it like to any other program.

## Where to go next

The tutorials in this section are written for beginners and are best read in
order. For exact behaviour, see the [Reference](/reference/error-codes/)
and [Developer](/developer/architecture/) sections.
