# RadioHead

RadioHead is an app for a Yealink T4XS running [yealink-t4x-linux](https://github.com/yealink-t4x-linux/yealink-t4x-linux), which turns it into a radio control head that can access amateur radio networks over the internet, or drive a real radio.

<div class="shots" markdown>
<figure markdown>![The main screen](images/main.png)<figcaption>Listening on a DMR channel</figcaption></figure>
<figure markdown>![A call coming in](images/rx.png)<figcaption>A call coming in</figcaption></figure>
</div>

## Supported networks and hardware

| Mode | What you connect to | Required codec(s) |
|---|---|---|
| [DMR over IP](dmr-ysf-dstar.md#dmr) | a DMR master or XLX reflector (homebrew protocol): talkgroups and private calls | an AMBE [vocoder](vocoders.md) |
| [YSF over IP](dmr-ysf-dstar.md#ysf) | a YSF reflector, V/D mode 2 | an AMBE vocoder |
| [D-STAR over IP](dmr-ysf-dstar.md#d-star) | a reflector module over DExtra or DCS | an AMBE vocoder |
| [M17 over IP](m17.md) | an M17 reflector module | the Codec2 module |
| [EchoLink](echolink-allstar.md#echolink) | a node or conference, direct or through a proxy | N/A |
| [AllStarLink](echolink-allstar.md#allstarlink) | a node, as an app | N/A |
| [SDR receiver](sdr.md) | an UberSDR receiver, with a waterfall | N/A |
| [RadioFoundry radio](radiofoundry.md) | a DM-32UV on its programming cable | N/A |

Everything you set up (your callsign, servers, channels and zones) lives in one file, the [code plug](code-plug.md), which you edit in the browser.

## Where to start

1. [Getting started](getting-started.md): install the app and make a first code plug.
2. [Screens and keys](screens-and-keys.md): what each key does.
3. The page for the mode you want to use.
