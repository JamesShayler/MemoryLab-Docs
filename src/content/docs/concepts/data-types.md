---
title: Data types
description: How the same bytes can mean different values, and which types the scanner searches.
---

Memory holds bytes. A **data type** says how many bytes to read and how to
interpret them. The [memory scanner](/user-guide/memory-scanner/) needs to know
the type before it can compare anything.

## Types the scanner searches

| Scanner name | Size in bytes | Holds | Range |
| --- | --- | --- | --- |
| `i8` | 1 | signed whole numbers | -128 to 127 |
| `u8` | 1 | unsigned whole numbers | 0 to 255 |
| `i16` | 2 | signed whole numbers | -32,768 to 32,767 |
| `u16` | 2 | unsigned whole numbers | 0 to 65,535 |
| `i32` | 4 | signed whole numbers | -2,147,483,648 to 2,147,483,647 |
| `u32` | 4 | unsigned whole numbers | 0 to 4,294,967,295 |
| `i64` | 8 | signed whole numbers | about -9.2 to 9.2 quintillion |
| `u64` | 8 | unsigned whole numbers | 0 to about 18.4 quintillion |
| `f32` | 4 | approximate decimal numbers (`float`) | about 7 significant digits |
| `f64` | 8 | approximate decimal numbers (`double`) | about 15 significant digits |
| `string` | 1 to 256 | text, as UTF-8 or UTF-16 | |
| `bytes` | 1 to 256 | an exact sequence of bytes | |

## Choosing a type

- For a whole number, start with `i32`. It is a very common choice in programs.
- If nothing is found, try `f32` and `f64`: a number shown without decimals may
  still be stored with them.
- Then try the other integer sizes.
- For a name or a message, use `string`.

## Signed and unsigned

The byte `0xFF` is 255 as an unsigned integer and -1 as a signed one.

## Byte order

x86 and x64 store the least significant byte first (**little-endian**). The
32-bit value `0x11223344` is stored as `44 33 22 11`. Keep this in mind when you
search for a number as a `bytes` pattern.

## Text encodings

The same text has different bytes in different encodings. `Hi` is `48 69` in
UTF-8 and `48 00 69 00` in UTF-16. If a text search finds nothing, try the other
encoding.

## Pointers

A pointer is an address stored in memory. It takes 8 bytes in a 64-bit process
and 4 in a 32-bit one. The scanner has no separate pointer type. To find a value
again after a restart through pointers, see
[saved pointers](/user-guide/pointers/).

## Floating point

Most decimal fractions cannot be stored exactly in `f32` or `f64`, so an exact
comparison of bytes would usually fail. See
[how floating point values match](/concepts/scan-results/#floating-point-matching).
