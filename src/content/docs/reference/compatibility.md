---
title: Compatibility
description: Supported systems, targets and toolchains.
---

## Running MemoryLab

| Item | Requirement |
| --- | --- |
| Operating system | Windows 10 or 11, x64 |
| Web view | Microsoft Edge WebView2 Runtime |
| Other platforms | Not supported |

## Target processes

MemoryLab lists running processes and labels those it can query `x64`, `x86`,
`arm64` or `unknown`. What it can inspect depends on the permissions of your user
account. Protected and elevated processes cannot be inspected, scanned, edited or debugged.
The [debugger](/user-guide/debugger/#when-a-program-is-refused) is also refused by
some other programs.
MemoryLab refuses to run as administrator, including where Windows runs every
program with administrator rights (the built-in Administrator account, or User
Account Control turned off). The
[editor](/user-guide/memory-editor/#what-is-refused-and-why) writes only to
ordinary read-write data.
[Keeping values after closing](/user-guide/keep-after-closing/) works with 64-bit
programs only.

## Building

A 64-bit toolchain is required: llvm-mingw or MSVC. See
[Building](/developer/building/).

MemoryLab does not work around anti-cheat systems or other process protections.
