---
title: Debugging workflows
description: Ways to use MemoryLab while developing and testing your own application.
---

Use these on your own application or one you are authorised to test. Save your
work first: the [debugger](/user-guide/debugger/) is new and can crash the
program.

## Which code changes this value?

1. [Scan](/user-guide/memory-scanner/) for the value and narrow until few
   addresses remain.
2. Show the address in the [editor](/user-guide/memory-editor/) and select
   [**Find what writes to this**](/user-guide/debugger/#find-what-writes-to-this).
3. Change the value in the program. Note the places listed, such as
   `app.exe+0x1050`, and open **Details** for the registers.
4. **Detach**.

## Does the program work without that write?

Select [**Stop this instruction writing**](/user-guide/debugger/#stop-this-instruction-writing),
try the program, then select **Let it write again**. The same instruction may
write many other values, so restart the program afterwards if anything looks
wrong.

## Where is the program now?

In Advanced mode, **Pause the program**, choose a **Thread** and read its call
stack. **Resume** when you have finished.

## Checks that need no debugger

The Process Explorer and Monitor change nothing and do not attach:

- Is it running, and is it the x64 or x86 build?
- From which folder was it started?
- Which DLLs did it load, and from which paths?
- Do its CPU use, memory in use, handles or threads keep rising, and which DLLs
  does it load or unload? Use the [Monitor](/user-guide/runtime-tools/).
