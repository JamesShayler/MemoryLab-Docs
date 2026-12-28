---
title: Application memory
description: How Windows gives each process its own address space.
---

A running program is a **process**. Windows gives each process its own
**virtual address space**: a private view of memory in which its code and data
live. The same address in two processes normally refers to different things.

Windows maps this virtual memory to physical RAM, or keeps it on disk until it is
needed.

## Committed, reserved and free

- **Committed** memory is backed by RAM or the page file and can be used.
- **Reserved** memory sets aside addresses without backing them yet.
- **Free** addresses are not in use.

## Two ways to measure "memory used"

MemoryLab shows two different figures:

- **Memory in use** (working set) is what is currently in physical RAM.
- **Committed memory** is the total of committed regions in the address space.

They usually differ. Committed memory can include pages that are not in RAM, and
pages shared with other processes, such as system DLLs, can appear in the figures
of several processes.

## What is loaded into a process

The executable and the DLLs it uses are **modules**. Alongside them are the
heap, where a program creates data while running, and a **stack** for each
thread.

The [memory scanner](/user-guide/memory-scanner/) searches the contents of this
memory for values.

Next: [Addresses](/concepts/addresses/).
