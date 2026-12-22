# EchoLink and AllStarLink

Both connect to a **node**. Neither needs a vocoder: EchoLink's GSM and AllStarLink's G.711 are done in software.

**Node** lists the nodes in your contacts; **Connect** connects to one. **Menu, Save to channel** keeps a changed node.

## EchoLink

Your callsign must be validated by EchoLink, and its password goes in the EchoLink server in the code plug.

<div class="shots" markdown>
<figure markdown>![EchoLink, in a QSO](images/echolink.png)<figcaption>In a QSO with the echo test</figcaption></figure>
<figure markdown>![Choosing a node](images/echolink-nodes.png)<figcaption>Node: who to connect to</figcaption></figure>
</div>

- RadioHead logs in to the EchoLink addressing server, finds the channel's node and holds a QSO with it.
- **Menu, Disconnect** ends the QSO. RadioHead stays logged in and **answers stations that call you** (unless the code plug turns that off).
- Contacts can be stations, links and repeaters (`-L`, `-R`) or conferences (`*ECHOTEST*`).

![A station calling in](images/echolink-incoming.png){ .shot }

!!! info "Proxies and ports"
    EchoLink needs UDP ports 5198 and 5199 to reach the phone. Behind a router that doesn't allow that, use a proxy, which needs neither. By default RadioHead picks a **public proxy** from EchoLink's list (nearest first, trying the next if one is busy). The code plug can name your own proxy, or none for a direct connection.

## AllStarLink

RadioHead connects **as an app**, not as a node: you don't need a node number of your own, and nothing needs forwarding (IAX2 on UDP 4569, outgoing).

<div class="shots" markdown>
<figure markdown>![AllStarLink, connected](images/allstar.png)<figcaption>Connected to node 2001</figcaption></figure>
<figure markdown>![Hearing a node](images/allstar-rx.png)<figcaption>Hearing the node</figcaption></figure>
</div>

- By default it signs in with your **AllStarLink portal** callsign and password, fetching a one-time token for each call.
- Alternatively, a node owner can give you a fixed IAX user and secret.
- Nodes are found in the AllStarLink directory; a contact can give an address for one that isn't listed.
- **Mute** keys the node. A node that hangs up or refuses isn't called again until **Menu, Reconnect**.
