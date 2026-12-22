# RadioFoundry radio

RadioHead can be the control head for a radio running [RadioFoundry](https://github.com/RadioFoundry/RadioFoundry) firmware, connected to the phone's USB socket by its programming cable. The radio does the RF, the modes and the vocoder; the phone controls it and carries its audio. The first radio supported is the **DM-32UV**.

<div class="shots" markdown>
<figure markdown>![A DMR channel on the radio](images/rf.png)<figcaption>A DMR channel on the radio</figcaption></figure>
<figure markdown>![Hearing a call through the radio](images/rf-rx.png)<figcaption>A call heard by the radio</figcaption></figure>
</div>

!!! warning "Before you start"
    - **The radio's firmware must be built with USRP support.** It is off by default on the DM-32UV and the other HR_C7000 radios: build with `make BOARD=dm32 CONFIG_NET_USRP=y`, or tick it in the web installer's Custom build. Without it RadioHead can control the radio, but can't hear or talk through it.
    - **The radio connects to the phone's USB socket with its USB programming cable.** The phone supports cables with FTDI, CH340/CH341, CP210x and PL2303 USB serial chips, and CDC-ACM devices. The DM-32UV's usual cable is a CH340.

The screen shows the radio's zone and channel, frequency, mode, signal, squelch and battery.

## Keys

| Key | |
|---|---|
| ++"Up"++ / ++"Down"++ | the radio's previous or next channel (in VFO, its frequency by a step) |
| ++"Left"++ / ++"Right"++ | previous or next zone |
| digits, then ++"#"++ | that channel in the zone |
| digits with ++"*"++ as the point, then ++"#"++ | VFO frequency: `145*525#` is 145.525 MHz |
| ++"OK"++ | the talkgroup screen (DMR) |
| ++"Mute"++ | talk through the radio |
| **Menu** | power, squelch, monitor; Reconnect links again |

## What you need

- The radio needs a **DMR ID** in its own codeplug.
- Audio on the phone needs RadioFoundry's **USRP** support built into the radio's firmware (on the DM-32UV, `make BOARD=dm32 CONFIG_NET_USRP=y` or the web installer's Custom build). Without it RadioHead still controls the radio, but the audio stays on the radio's own speaker and PTT is refused ("Audio stays on the radio").
- FM audio also needs the board's FM audio tap. Where the radio refuses it, RadioHead says **FM audio stays on the radio**.

![An FM channel whose audio stays on the radio](images/rf-fm.png){ .shot }

The radio goes in the code plug as a device, found by its cable's USB IDs. A CH340 cable, the usual one for the DM-32UV, is `vid` 6790, `pid` 29987. See [Code Plug](code-plug.md).
