---
title: Introduction
description: What MemoryLab is, what works today and what is planned.
---

SHARLAB MemoryLab is an app for Windows 10 and 11 (x64) for application
development, debugging, research and authorised testing.

## What works today

Version 0.1.0 is a pre-release. It provides a **read-only Process Explorer**:

- a list of running processes with search;
- each process's location, architecture, memory in use and thread count;
- in Advanced mode, sorting, memory regions and loaded modules;
- Simple and Advanced modes, and light and dark themes;
- inline explanations and a short tour.

It reads information only. It does not read the contents of another process's
memory, and it changes nothing in other processes.

## What is planned

These are **not implemented**:

- memory scanner
- memory and hex editor
- debugger
- runtime diagnostics
- workspaces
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
