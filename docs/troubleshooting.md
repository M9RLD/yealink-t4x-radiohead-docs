# Troubleshooting

RadioHead says what is wrong in the top bar, in the server line under it, and in short notices on the screen.

<div class="shots" markdown>
<figure markdown>![Login refused](images/refused.png)<figcaption>Wrong password: the server refused the login</figcaption></figure>
<figure markdown>![Vocoder missing](images/vocoder-missing.png)<figcaption>The vocoder went away: calls listed, no audio</figcaption></figure>
</div>

| You see | What to do |
|---|---|
| **No link**, **Login refused** | check the server's address, port and password in the code plug; **Menu, Reconnect** tries again |
| **Connecting**, **No answer from server** | the server is unreachable: check the address and your network |
| **Refused by reflector** | the reflector or module turned you away; try another module |
| **Not linked**, **TX waits for the link** | you can't transmit until the link is up |
| **No vocoder found, so TX is off**, **No audio** | plug in the DVstick, or check the AMBEserver ([Vocoders](vocoders.md)) |
| **AMBEserver ... not reachable** | the AMBEserver's host or port is wrong, or it isn't running |
| **Needs a Codec2 module** | install Codec2 from the app store for M17 |
| **No server in the code plug** | add a server for that mode |
| **Node not online**, **Node hung up** | EchoLink or AllStarLink: the node is away, or ended the call |
| **TX off**, **Off: listen only** | turn **Transmit** back on in the Menu |
| **Code plug not read: the one before is used** | the new file has an error; the phone keeps the last good one. Fix it in the editor |
| **Code plug refused: ...** | the file is valid JSON but breaks a rule; the reason follows |
| **Audio stays on the radio** | RadioFoundry: the radio's firmware lacks USRP ([RadioFoundry radio](radiofoundry.md)) |

![A code plug with an error](images/badplug.png){ .shot }

## EchoLink

- No calls arrive and nodes don't answer: UDP 5198 and 5199 aren't reaching the phone. Use a proxy (the default) or forward the ports.
- Login refused: your callsign must be validated by EchoLink first.

## Reporting a problem

Report bugs and ask for features in the [apps repository's issues](https://github.com/yealink-t4x-linux/yealink-t4x-apps/issues).

1. [Search the open issues](https://github.com/yealink-t4x-linux/yealink-t4x-apps/issues?q=is%3Aissue+RadioHead) first: someone may have reported it already.
2. Click **New issue** and put **RadioHead** at the start of the title, for example *RadioHead: EchoLink login refused through a proxy*.
3. Include:
    - the phone model (T48S or T46S), and the firmware and RadioHead versions (the web setup page shows both, under Update and Apps);
    - the mode, and the kind of server or device (a DMR master, a YSF reflector, a DVstick...);
    - what you did, what you expected, and what happened instead;
    - a photo or screenshot of the phone's screen, if it shows a message;
    - the log, if you can get it: with SSH turned on, RadioHead's log lines are in `/var/log/t48/shell/current` on the phone.

!!! warning "Keep private things out"
    Issues are public. Remove passwords, and anything else you don't want shared, from code plugs and logs before you attach them.
