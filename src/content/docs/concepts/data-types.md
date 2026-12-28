---
title: Data types
description: How the same bytes can mean different values.
---

Memory holds bytes. A **data type** says how many bytes to read and how to
interpret them.

:::note
This is general background. The current version of MemoryLab does not read or
display values from another process.
:::

| Type | Size in bytes | Holds |
| --- | --- | --- |
| 8-bit integer | 1 | whole numbers |
| 16-bit integer | 2 | whole numbers |
| 32-bit integer | 4 | whole numbers |
| 64-bit integer | 8 | whole numbers |
| `float` | 4 | approximate decimal numbers |
| `double` | 8 | approximate decimal numbers, with more precision |
| Text | varies | characters in an encoding such as UTF-8 or UTF-16 |
| Pointer | 8 in a 64-bit process, 4 in a 32-bit one | an address |

## Signed and unsigned

The byte `0xFF` is 255 as an unsigned integer and -1 as a signed one.

## Byte order

x86 and x64 store the least significant byte first (**little-endian**). The
32-bit value `0x11223344` is stored as `44 33 22 11`.
