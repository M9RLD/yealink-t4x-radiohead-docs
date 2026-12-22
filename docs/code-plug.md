# Code Plug

Everything RadioHead needs is in one JSON file, the **code plug** (`codeplug.json`): your station, the servers, vocoders and other devices, contacts, channels and zones. RadioHead reads it again as soon as it changes (never mid-transmission). A file it can't load changes nothing, and the phone says why.

## The code plug editor

On the phone's web setup page, open **Apps, RadioHead, Code plug editor** (firmware with app API level 14 or later). It opens the phone's code plug; **Save to phone** writes it back.

![The channel list in the editor](images/editor-channels.png){ .web }

| Page | What goes there |
|---|---|
| **Station** | your callsign, transmit time-out, and mic or a test tone |
| **Modes** | per-mode settings: your DMR ID, the D-STAR message and suffix, your EchoLink name and location |
| **Vocoders** | a DVstick or AMBEserver, and which codec does each mode's voice |
| **Servers** | DMR masters, reflectors, EchoLink and AllStarLink logins, SDR receivers |
| **Contacts** | talkgroups and private IDs, M17 callsigns, EchoLink and AllStarLink nodes |
| **Channels** | numbered channels, each a mode, server and destination |
| **Zones** | named lists of channels, in your order |

![Servers](images/editor-servers.png){ .web }

**Edit** on any row opens it. A channel needs a number, a name, a server and its destination:

![Editing a DMR channel](images/editor-channel.png){ .web }

The toolbar also has **Undo** and **Redo**, **Open file...** and **Download** for a copy on your computer, **Example** for a filled-in code plug, and **View JSON**.

## Without the editor

On older firmware, use **Apps, RadioHead, Code plug** on the web setup page: **Download** the file, edit it, and **Upload** it. An upload replaces the whole file.

The format is documented, with JSON Schemas and an example, in [the schema README](https://github.com/yealink-t4x-linux/yealink-t4x-apps/blob/testing/apps/radiohead/schema/README.md). Its rules in short:

- strict JSON, UTF-8, at most 1 MB;
- channel numbers and ids are unique across the whole file;
- keep keys you don't understand; tools and the app pass them through;
- leave out anything not set, and the app uses its default.

## Limits

| | |
|---|---|
| Channels | 100, of every mode together |
| Contacts | 256 per mode |
| Servers | 16 |
| Zones | 64 |
| Transmit time-out | 1 to 600 s (default 180) |
