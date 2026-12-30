---
title: Building from source
description: Tutorial for building MemoryLab from source on Windows.
---

:::note[Source access required]
The source code is not yet publicly available. Follow this tutorial only if you
already have a copy of it. For the installer and portable zip, see
[Installing MemoryLab](/getting-started/install/).
:::

This tutorial uses the default toolchain, llvm-mingw. For other options see
[Building](/developer/building/).

## Before you start

You need Windows 10 or 11 (x64) and:

| Tool | Requirement |
| --- | --- |
| [CMake](https://cmake.org/) | 3.28 or newer |
| [Ninja](https://ninja-build.org/) | the build tool CMake drives |
| [Node.js](https://nodejs.org/) | 22.12 or newer |
| [llvm-mingw](https://github.com/mstorsjo/llvm-mingw) | 64-bit; `clang++` must be on `PATH` |
| [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) | to run the app |

The first build downloads pinned third-party components, so you need an internet
connection.

## Build

1. Open PowerShell in the folder that holds the MemoryLab source.

2. Run the build script:

   ```powershell
   .\scripts\build.ps1
   ```

   It installs the frontend packages, runs the frontend tests, builds the user
   interface, compiles the native code, runs the native tests and copies the
   interface next to the app. It stops at the first step that fails.

3. When it finishes it prints the path of the app:

   ```text
   build\llvm\bin\memorylab.exe
   ```

If PowerShell refuses to run the script because of its execution policy, you can
allow it for that one run:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\build.ps1
```

Keep the files in the `bin` folder together: the app needs
`memorylab-engine.exe`, `memorylab-debugger.exe`, `WebView2Loader.dll`,
`memorylab-keeper.dll` and the `ui` folder beside it.

Next: [First launch](/getting-started/first-launch/).
