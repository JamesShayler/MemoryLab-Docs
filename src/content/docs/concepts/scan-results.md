---
title: Understanding scan results
description: The general idea of memory scanning and how to read its results.
---

:::caution
MemoryLab does not have a scanner yet. This page explains memory scanning in
general; it does not describe MemoryLab's behaviour.
:::

A **memory scan** looks through a process's memory for bytes that match a value
of a chosen [data type](/concepts/data-types/).

## Narrowing results

A first scan for a common value can match many addresses. The usual technique is:

1. Search for the value the program shows now.
2. Make the value change in the program.
3. Keep only the earlier matches that now hold the new value.
4. Repeat until few matches remain.

## Reading results with care

- A match only means the bytes are equal. It does not mean the address holds the
  thing you are looking for.
- A program may keep several copies of a value, such as one it uses and one it
  only displays.
- The value may be stored in a different type or be transformed.
- An [address](/concepts/addresses/) can stop being valid when the program frees
  or moves the data, or restarts.
