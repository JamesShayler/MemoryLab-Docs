---
title: Installing MemoryLab
description: The installer and portable zip of MemoryLab 0.1.0, the SmartScreen warning and WebView2.
---

:::caution[Not released yet]
MemoryLab 0.1.0 has not been published, so there is nothing to download. This page
describes how installing it works. Until then, only those with the source can
[build it](/getting-started/installation/).
:::

## What you need

- Windows 10 or 11, x64.
- The [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/),
  which most Windows 10 and 11 computers already have.

No administrator rights are needed, and MemoryLab will not run as administrator.

## The files of a release

| File | Use |
| --- | --- |
| `MemoryLab-0.1.0-windows-x64-setup.exe` | Installer, for your Windows account only |
| `MemoryLab-0.1.0-windows-x64-portable.zip` | Portable copy, with nothing to install |
| `SHA256SUMS.txt` | SHA-256 checksums of the other two |

## Check the download

In PowerShell, in the folder with the file, compare the result with the line for
it in `SHA256SUMS.txt`:

```powershell
Get-FileHash .\MemoryLab-0.1.0-windows-x64-setup.exe -Algorithm SHA256
```

A matching checksum shows that the file is the one on the release page. It does
not show who built it.

## SmartScreen will warn you

The files are **not signed**. Windows SmartScreen will probably warn about an
unknown publisher, and antivirus software may flag a tool that reads and writes
other programs' memory. Run a file only if you got it from the official release
page and its checksum matches. To continue past the SmartScreen warning, select
**More info**, then **Run anyway**. Computers managed by an organisation may not
allow this.

## Installer

1. Run the setup file.
2. If the WebView2 Runtime is missing, setup says so and offers to open
   Microsoft's download page. You can install MemoryLab first, but it will not
   start without the runtime.
3. Start MemoryLab from the Start menu.

It installs to `%LOCALAPPDATA%\Programs\MemoryLab` and appears in **Installed
apps**. To install over an existing copy, close MemoryLab and run the new setup.

## Portable zip

Extract the **whole folder**, then run `memorylab.exe` in it. Keep the files
together: it needs the other programs, `WebView2Loader.dll` and the `ui` folder
beside it. If WebView2 is missing, MemoryLab says so when it starts.

## Your data and uninstalling

Both versions keep your data in `%LOCALAPPDATA%\SHARLAB\MemoryLab`: saved
pointers, workspaces, logs and settings.

- The uninstaller asks whether to delete that folder. The default is to keep it,
  and a silent uninstall always keeps it.
- To remove the portable version, delete its folder, and the data folder if you
  no longer want it.

There are no automatic updates.

Next: [First launch](/getting-started/first-launch/).
