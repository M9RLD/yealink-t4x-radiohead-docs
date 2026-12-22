# SDR receiver

RadioHead can listen to an [UberSDR](https://ubersdr.org) receiver (0 to 30 MHz), with a waterfall. It is **receive only**: Mute does nothing here.

![An SDR channel](images/sdr.png){ .shot }

## Choosing a receiver

**Menu, Servers** lists your own receivers first, then the public UberSDR list by distance. **Refresh** fetches the list again; **Use** switches.

![The receiver list](images/sdr-receivers.png){ .shot }

## Tuning

On the main screen:

| Key | |
|---|---|
| ++"Left"++ / ++"Right"++ | tune down or up by the step (hold to keep going) |
| ++"#"++ | next tuning step |
| **Band** | choose a band |
| ++"OK"++ or **Waterfall** | the full waterfall screen |

<div class="shots" markdown>
<figure markdown>![The waterfall screen](images/sdr-waterfall.png)<figcaption>The waterfall screen</figcaption></figure>
<figure markdown>![Bands](images/sdr-bands.png)<figcaption>Bands</figcaption></figure>
</div>

On the waterfall screen:

| Key | |
|---|---|
| ++"Left"++ / ++"Right"++ | tune by the step |
| ++"Up"++ / ++"Down"++ | zoom in or out |
| ++"OK"++ | type a frequency in kHz |
| soft keys | Mode, Filter, Band; **More** for Step, Save, Zoom |
| touch (T48S) | tap the waterfall to tune, drag to pan, tap the frequency to type it; the band, mode and filter buttons along the bottom |

**Save** stores the frequency, mode, filter and view in the current channel, or in a new one if you are not on a channel.
