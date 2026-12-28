---
title: Advanced scanning
description: Unknown values, ranges, byte patterns, text encodings and strategies for hard-to-find values.
---

This page assumes you know the [memory scanner](/user-guide/memory-scanner/) and
use **Advanced** mode. Everything here is scanning, which only reads memory.

## Unknown initial value

Use it when a value is not shown as a number, such as a bar or a hidden state.

1. Choose the **Value type** and the comparison **Unknown initial value**, then
   select **First scan**. Every candidate address is recorded.
2. Make the value change, then narrow with **Has increased**, **Has decreased**
   or **Has changed**.
3. While the value stays still, narrow with **Has not changed**. This removes
   addresses that change by themselves, such as timers and counters.
4. Repeat, alternating changes and quiet periods.

The first count is very large, and in a big process the record of it goes to
[temporary files](/advanced/performance/#temporary-files): expect gigabytes to be
written to your drive, holding the program's memory, unless you turn
**Use temporary disk space for large scans** off. If the drive or a
[limit](/advanced/performance/#result-limit) runs out, the notice about an
incomplete list means the address you want may already be gone.

If nothing useful remains, start again with another type: `f32` and `f64` are the
usual alternatives to `i32`.

## Ranges

**Is between (inclusive)** is useful when you know roughly what a value is, such
as a position shown rounded. **Is greater than** and **Is less than** exclude the
value you enter. See
[floating point matching](/concepts/scan-results/#floating-point-matching).

## Hexadecimal input

Whole-number types accept hexadecimal, such as `0x1F4` for 500. For a signed
type, hexadecimal can describe any bit pattern of that width: `0xFF` as `i8`
is -1. In a **Is between** range, the interface checks the order of the two
bounds as you wrote them, so use decimal numbers for ranges of negative values.

## Byte patterns

**Byte pattern** finds an exact run of 1 to 256 bytes at any address:

```text
DE AD BE EF
```

Numbers are stored little-endian, so the 32-bit value 5000 (`0x1388`) appears as
`88 13 00 00`. There are no wildcards. When narrowing you can require the same
pattern, or keep matches that have **changed** or **not changed**.

## Text

Text is matched byte for byte: it is case sensitive and needs no terminating
zero, so it also matches inside longer text. Choose **UTF-8** or **UTF-16** under
**Text encoding**; if one finds nothing, try the other. **Has changed** and
**Has not changed** compare the same number of bytes as the text you first
searched for.

## Alignment

With **Aligned addresses only**, a 4-byte type is tested only at addresses
divisible by 4, and an 8-byte type at addresses divisible by 8. Turn it off when
a value may be packed inside a structure or a file buffer. This tests more
addresses, so it takes longer and matches more by chance.

## Read-only memory

With **Writable memory only** turned off, the scan also reads data and code the
program cannot write to, such as constant strings. Changing values are rarely
there.

## Narrowing with different comparisons

Each narrowing step can use a different comparison. The value type, encoding,
alignment and writable setting are fixed by the first scan.
