---
title: Architecture
description: The parts of MemoryLab and how they communicate.
---

```text
+------------------------------+        named pipe        +-----------------------+
| memorylab.exe (host)         |  <-------------------->  | memorylab-engine.exe  |
|   WebView2: React interface  |      JSON, protocol v1   |   native inspection   |
+------------------------------+                          +-----------------------+
```

| Part | Source folder | Role |
| --- | --- | --- |
| Frontend | `apps/frontend` | React and TypeScript interface, built with Vite |
| Host | `apps/desktop-host` | Win32 window holding WebView2; relays messages |
| Engine | `engine` | C++20 process that answers requests |
| Protocol library | `libraries/protocol` | Request validation and response encoding |
| Tests | `tests` | Native unit and integration tests |

The source is not yet publicly available; the folder names are given for those
who have it.

## Request path

1. The interface posts a JSON string to the host through WebView2.
2. The host writes it to the pipe from a worker thread.
3. The engine validates it, does the work and writes one response.
4. The host posts the response back to the interface, which matches it by `id`.

## Security boundaries

- The interface is loaded only from the local `ui` folder. Other navigation, new
  windows and permission requests are refused, and developer tools are disabled.
- Production builds of the interface set a Content Security Policy.
- The engine's pipe has a random name, can be opened only by the current user and
  rejects remote clients. The engine accepts only the host's process ID, and the
  host checks that it reached the engine it started.
- The engine is placed in a job object, so it ends when the host exits.
- The protocol limits message sizes and JSON nesting depth.
