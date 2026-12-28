---
title: Addresses
description: How memory addresses are written and why they change.
---

An **address** is the number of a byte in a process's virtual address space.
Addresses are usually written in hexadecimal with a `0x` prefix, for example
`0x140000000`.

## Base addresses

The **base address** of a region or module is where it starts. A position inside
it can be described as base plus **offset**: if a module starts at
`0x140000000`, then offset `0x1000` is at `0x140001000`.

## Why addresses change

An address is only meaningful within one run of one process. Windows can load
modules at different places (address space layout randomisation), and data
created while a program runs can be placed anywhere the allocator chooses. An
offset from a module's base often stays the same between runs of the same build,
but an update to the program can change it.

## Large numbers

A 64-bit address can exceed the range that JavaScript numbers hold exactly, so
MemoryLab's [protocol](/developer/ipc-protocol/) sends addresses as strings.
