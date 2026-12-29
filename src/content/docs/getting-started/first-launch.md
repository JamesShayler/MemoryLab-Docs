---
title: First launch
description: Start MemoryLab and inspect your first process.
---

This tutorial assumes you have [installed MemoryLab](/getting-started/install/) or
[built it](/getting-started/installation/).

1. Start the app from the Start menu, or run `memorylab.exe` in the portable
   folder. A build from source starts with:

   ```powershell
   .\build\llvm\bin\memorylab.exe
   ```

   Do not run it as administrator: MemoryLab refuses to start that way.

2. The first time, a short four-step tour appears above the window's content.
   Follow it with **Next**, or select **Skip tour**. **Show tour** brings it
   back later.

3. The running processes are listed on the left, under **Programs running now**.
   The list refreshes every three seconds.

4. Start a program you know, such as Notepad.

5. Press <kbd>Ctrl</kbd>+<kbd>F</kbd> and type part of its name, for example
   `notepad`.

6. Click it, or press <kbd>Down arrow</kbd> to move into the list and then
   <kbd>Enter</kbd>. The right-hand side shows its process ID, where it is
   installed and the memory it is using, with **Find a value in this program**.

7. Select the **?** button beside a label to read what it means.

8. Select **Advanced**. You can now sort the process list, see more about the
   process and view its **Memory regions** and **Modules** under **Inside this
   program**.

If a process cannot be inspected, MemoryLab tells you why. Windows protects some
processes, including elevated and system processes; this is expected.

If the app does not start, see [Troubleshooting](/advanced/troubleshooting/).

Next: [Understanding the interface](/getting-started/interface/), then
[Your first memory scan](/getting-started/first-memory-scan/) and
[Your first memory edit](/getting-started/first-memory-edit/).
