# Getting started

## What you need

- A Yealink **T48S** or **T46S** running [yealink-t4x-linux](https://github.com/yealink-t4x-linux/yealink-t4x-linux). The browser code plug editor needs firmware with app API level 14 or later; older firmware can still upload a code plug file.
- A network connection that can reach the servers you want to use.
- For DMR, YSF or D-STAR: an AMBE vocoder, either a **DVstick** in the phone's USB socket, an **AMBEserver** on your network, or a codec module, such as the [experimental software vocoder](vocoders.md#software-ambe-vocoder-experimental) from a third-party app feed. See [Vocoders](vocoders.md).
- For M17: the **Codec2** module from the app store.

## Install the app

RadioHead is in the **Testing** app feed.

1. On the phone's web setup page, go to **Settings, Apps, Feeds** and add the Testing feed:
   `https://yealink-t4x-linux.github.io/yealink-t4x-apps/testing/index.json`
2. Under **Apps**, install **RadioHead** (category Radio). Install **Codec2** too if you want M17.
3. Open it from the phone's app launcher.

An app installed from the Testing feed takes its updates from that feed.

## Create a code plug

The first time, RadioHead has no code plug, so there is nothing to connect to.

1. On the web setup page open **Apps, RadioHead, Code plug editor**.
2. Click **New** (or **Example** to start from a filled-in one).
3. On **Station**, enter your callsign. The editor's other pages are covered in [Code Plug](code-plug.md).
4. Add a **Server**, then a **Channel** that uses it.
5. Click **Save to phone**. RadioHead reads the new code plug straight away.

![The Station page of the code plug editor](images/editor-station.png){ .web }

## First contact

Back on the phone, RadioHead logs in to the channel's server. The bar at the top shows **Listening** once it is linked.

- **Lift the handset** to hear it there, or leave it down for the speaker.
- **Hold Mute** and talk. Release it to stop.
- Calls you hear go into [Last heard](last-heard-and-menu.md).

!!! tip
    Most networks have a parrot or echo test (DMR talkgroup 9990, the EchoLink `*ECHOTEST*` conference). Use one to check your audio before calling anyone.
