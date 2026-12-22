# Vocoders

DMR, YSF and D-STAR carry **AMBE** voice, which needs a vocoder. M17 needs **Codec2**. EchoLink, AllStarLink, the SDR receiver and a RadioFoundry radio need nothing extra.

| Option | What it is | Set up |
|---|---|---|
| **DVstick** | a USB AMBE vocoder in the phone's USB socket | add it on the editor's **Vocoders** page (found by its USB IDs) |
| **AMBEserver** | an AMBE vocoder elsewhere on your network, such as AMBEserverPP with a DVstick or ThumbDV | add it on **Vocoders** with its host and port (2460 by default) |
| **Codec module** | a vocoder in software, installed from the app store under RadioHead | install it; RadioHead finds it |

**Codec2** is a codec module from the app store; it brings M17.

## Software AMBE vocoder (experimental)

A third-party app feed has an experimental software AMBE vocoder, **AMBE (xombe)**, for DMR, YSF and D-STAR without a DVstick or AMBEserver.

!!! danger "Warning"
    This vocoder is third party and unsupported. It isn't part of the official app store, and its audio may not match a hardware vocoder.

1. On the phone's web setup page, go to **Settings, Apps, Feeds** and add:

    ```
    https://m9rld.github.io/t4x-radio-vocoders/index.json
    ```

2. Under **Apps**, install **AMBE (xombe)**. It is listed under RadioHead.

A DVstick or AMBEserver is the recommended transcoder.

## Which one is used

By default, for each codec:

1. the vocoder device in the code plug (DVstick or AMBEserver), which does every AMBE rate;
2. otherwise, an installed codec module that offers it.

The editor's **Vocoders** page can fix this per codec (DMR and YSF AMBE, D-STAR AMBE, Codec2): the device only, or one named module only.

The **Mode** list shows any mode that has no codec available, and why: **Needs a vocoder**, **Needs a Codec2 module**, or **Needs the ... module**.

![Modes without a codec](images/needs-codec.png){ .shot }

**Menu, Vocoder** shows what is doing the current mode's voice and whether it is ready.
