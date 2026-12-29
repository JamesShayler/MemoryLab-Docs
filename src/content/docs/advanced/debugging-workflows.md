---
title: Debugging workflows (planned)
description: Debugging workflows depend on the planned debugger.
---

:::caution[Planned - not implemented]
MemoryLab has no debugger.
:::

## What you can check today

The Process Explorer can help answer simple questions while developing your own
application:

- Is it running, and is it the x64 or x86 build?
- From which folder was it started?
- Which DLLs did it load, and from which paths?
- How does its committed memory change while it runs? The selected process's
  details update with each refresh.
- Do its CPU use, memory in use, handles or threads keep rising, and which DLLs
  does it load or unload? Use the [Monitor](/user-guide/runtime-tools/).
