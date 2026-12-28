---
title: Settings
description: The options MemoryLab has and where they are stored.
---

There is no settings screen. The options are the controls in the top bar.

| Setting | Values | Default | Remembered |
| --- | --- | --- | --- |
| Mode | Simple, Advanced | Simple | Yes |
| Theme | Light, Dark | Follows the Windows app theme until first stored | Yes |
| Auto-refresh | On, Off | On | No |

MemoryLab also remembers that you have finished or skipped the tour. The refresh
interval is three seconds and cannot be changed.

The desktop app keeps its web view data, including mode, theme and tour state,
in:

```text
%LOCALAPPDATA%\SHARLAB\MemoryLab\WebView2
```

Deleting this folder while MemoryLab is closed resets them. The theme is saved on
the first run, so later changes to the Windows theme are not followed.
