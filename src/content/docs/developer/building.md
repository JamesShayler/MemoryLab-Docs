---
title: Building
description: Build presets, options, tests and frontend development.
---

The source code is not yet publicly available. This page is for those who have a
copy. For a step-by-step first build, see
[Installation](/getting-started/installation/).

## Presets

| Preset | Compiler | Notes |
| --- | --- | --- |
| `llvm` (default) | `clang++` from llvm-mingw | Runtime linked statically |
| `msvc` | `cl` | Run from an x64 developer shell |

Both use Ninja and the `RelWithDebInfo` configuration, and treat warnings as
errors.

```powershell
.\scripts\build.ps1
.\scripts\build.ps1 -Preset msvc
```

## Native code only

```powershell
cmake --preset llvm
cmake --build --preset llvm
ctest --preset llvm
```

| CMake option | Default | Effect |
| --- | --- | --- |
| `MEMORYLAB_BUILD_TESTS` | `ON` | Build the unit and integration tests |
| `MEMORYLAB_BUILD_HOST` | `ON` | Build the desktop host |

This does not copy the interface next to the app; the build script does.

## End-to-end test

After a full build, a smoke test drives the real desktop app. It needs Node.js 24
or newer, the WebView2 Runtime and an interactive desktop session.

```powershell
node tests/e2e/smoke.mjs
```

Use `--bin build/msvc/bin` for an MSVC build. Its screenshot shows the real
process list of your computer, so check it before sharing.

## Packaging

```powershell
.\scripts\build.ps1
.\scripts\package.ps1     # output in build\package\llvm
```

This makes the installer, the portable zip and `SHA256SUMS.txt`. Packages built
locally have `-dev` in their names and are not for publishing: releases are built
with MSVC by a workflow that only creates a draft.

## Scanner benchmark

The benchmark is not part of `ctest`. From the source folder, with other busy
programs closed:

```powershell
.\tests\performance\record.ps1
.\tests\performance\record.ps1 -SizeMiB 512 -Reps 10
```

Use `-Preset msvc` for an MSVC build. Each run appends the commit, processor,
processor load beforehand, memory, Windows version and measurements to
`tests\performance\history\scan.jsonl`; no user or machine names are recorded.
It needs `git` on `PATH`.

## Frontend

```powershell
cd apps\frontend
npm ci
npm run dev     # development server with demo data
npm test
npm run build   # type check and production build
```

In a browser there is no engine, so the interface shows invented demo data.

## Dependencies

CMake downloads these at versions pinned by SHA-256: nlohmann/json, GoogleTest
and the Microsoft WebView2 SDK.
