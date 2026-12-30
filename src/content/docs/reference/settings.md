---
title: Settings
description: The options MemoryLab has and where they are stored.
---

There is no settings screen. The general options are the controls in the top bar;
scan options are part of the scan form and listed
[below](#scan-options).

| Setting | Values | Default | Remembered |
| --- | --- | --- | --- |
| Mode | Simple, Advanced | Simple | Yes |
| Theme | Light, Dark | Follows the Windows app theme until first stored | Yes |
| Auto-refresh (Advanced mode) | On, Off | On, and always on in Simple mode | No |

MemoryLab also remembers that you have finished or skipped the tour. The refresh
interval is three seconds and cannot be changed.

The desktop app keeps its web view data, including mode, theme and tour state,
in:

```text
%LOCALAPPDATA%\SHARLAB\MemoryLab\WebView2
```

Deleting this folder while MemoryLab is closed resets them. The theme is saved on
the first run, so later changes to the Windows theme are not followed.

## Editor

The editor has **Bytes per row** (Advanced mode; 8, 16 or 32; default 16),
**Kind of value** and **Text encoding**. None are remembered after MemoryLab is closed, and neither are
the watchlist, bookmarks or the history on screen. The watchlist and bookmarks
can be saved in a [workspace](/user-guide/workspaces/). All
[freezes](/user-guide/memory-editor/#freezing-a-value) end when it closes;
[kept values](/user-guide/keep-after-closing/) stay in their program. The
[write log](/user-guide/memory-editor/#the-write-log) is kept on disk.

## Debugger

The [debugger](/user-guide/debugger/) keeps no settings. Its
[log](/user-guide/debugger/#the-debugger-log) is kept on disk.

## Saved pointers

[Saved pointers](/user-guide/pointers/#where-pointers-are-kept) are kept between
runs in `%LOCALAPPDATA%\SHARLAB\MemoryLab\pointers.json`. The search settings,
**Maximum depth** (default 5) and **Maximum offset** (default 4096), are not
remembered.

## Workspaces

[Workspaces](/user-guide/workspaces/#the-file) are saved only when you select
**Save**, in `%LOCALAPPDATA%\SHARLAB\MemoryLab\workspaces.json`.

## Monitor

The [Monitor](/user-guide/runtime-tools/) stores nothing. Its readings, and
whether it is paused, are forgotten when MemoryLab closes.

## Scan options

None of these are remembered after MemoryLab is closed. See the
[memory scanner guide](/user-guide/memory-scanner/) for what each one does.

| Option | Mode | Default |
| --- | --- | --- |
| What are you looking for? | Simple | A whole number I can see |
| Stored as wide text | Simple, text | Off |
| It probably has decimals | Simple, unseen value | Off |
| Value type | Advanced | `i32` |
| Comparison | Advanced | Is exactly |
| Text encoding | Advanced, text | UTF-8 |
| Aligned addresses only | Advanced, numbers | On |
| Writable memory only | Advanced | On |
| Use temporary disk space for large scans | Advanced | On |

Simple mode always uses aligned addresses and writable memory, and allows
temporary disk space, whatever the Advanced settings say. The number of scan
threads and the sizes of the
[result limits](/advanced/performance/#result-limit) cannot be changed. Scan
results that go to disk are stored in
[temporary files](/advanced/performance/#temporary-files), separate from the
settings above.
