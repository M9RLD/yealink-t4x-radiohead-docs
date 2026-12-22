# Channels and zones

A **channel** is a saved setup: a mode, a server, and who to talk to on it (talkgroup and slot, module, DG-ID, node or frequency). Each has a **number**, unique across every mode.

## Changing channel

- **Up / Down** on the main screen step through the channels.
- **Type the number** and press **#** or **OK**.
- **Channels** (or **OK**) opens the list: pick one and press **Use**.

<div class="shots" markdown>
<figure markdown>![The channel list](images/channels.png)<figcaption>The channel list, all channels</figcaption></figure>
<figure markdown>![A zone's channels](images/channels-zone.png)<figcaption>A zone mixing DMR and M17</figcaption></figure>
</div>

Choosing a channel on another server logs in there; choosing one of another mode switches mode.

## Zones

A **zone** is a named group of channels, of any mode, in the order you choose. A channel can be in as many zones as you like. Zones are set up in the [code plug editor](code-plug.md).

- **Left / Right** on the main screen change zone, moving to its first channel (unless the current one is in it).
- In the channel list, **Zones** opens the list of zones; **Left / Right** there change zone without changing channel.
- On the T48S, touch the zone name on the main screen to open the zone list.
- **All channels** shows every channel of the current mode, by number.

![The zone list](images/zones.png){ .shot }

Within a zone, Up and Down step through its channels in the zone's order, changing mode where the next one is of another mode.

## Changing a channel on the fly

You can change the destination without editing the code plug: a talkgroup (DMR), a module (D-STAR, M17), a node (EchoLink, AllStarLink) or a frequency (SDR). The channel then shows **changed**. To keep it, use **Menu, Save to channel**.

## Servers

**Menu, Servers** (or **Right** when there are no zones) lists the servers for the current mode. **Use** logs in to another one; channels with no server of their own use it.

![The server list](images/servers.png){ .shot }
