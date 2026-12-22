# DMR, YSF and D-STAR

All three use a digital codec, so they need a [vocoder](vocoders.md): a DVstick, an AMBEserver, or a codec module.

## DMR

RadioHead logs in to a DMR master or XLX reflector with the homebrew (MMDVM) protocol, using the DMR ID in the code plug.

![A DMR channel](images/main.png){ .shot }

**Talkgroup** sets who you talk to:

- choose a talkgroup or private contact from the list, or
- **type a number**, then **#** (or **Set**). **\*** (or the **Private** soft key) switches between a group call and a private call to that DMR ID.

![Typing a talkgroup](images/talkgroup-entry.png){ .shot }

The list shows the contacts that belong to the server in use, plus those no channel uses. A changed talkgroup stays until you change channel; **Menu, Save to channel** keeps it.

!!! note "XLX reflectors"
    XLX usually listens on port 62030. A group call to 4001 to 4026 links modules A to Z, 4000 unlinks, and talkgroup 9 is the linked module.

## YSF

RadioHead links to a YSF reflector and sends System Fusion V/D mode 2 (DN), whose voice is the same AMBE+2 as DMR. A reflector is one room: every call goes to ALL, with the channel's **DG-ID**.

![A YSF channel](images/ysf.png){ .shot }

**Reflector** switches to another YSF reflector from the code plug. Calls show the caller's callsign and the gateway they came through. Voice Wide (full rate) calls are listed but can't be heard.

## D-STAR

RadioHead links to a reflector module as a dongle would, over **DExtra** (XRF, XLX) or **DCS**, with your message in the slow data.

<div class="shots" markdown>
<figure markdown>![A D-STAR channel](images/dstar.png)<figcaption>Linked to XLX000 module C</figcaption></figure>
<figure markdown>![Choosing a module](images/dstar-module.png)<figcaption>Module: choose a letter</figcaption></figure>
</div>

**Module** picks the reflector module. On the keypad, letters work as on a phone: **2** is A, again B, again C. Choosing another module links again. Calls show MY, its suffix and the message they carry.
