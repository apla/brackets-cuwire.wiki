---

layout: wiki-gui-page
permalink: /gui/BoardImages/

---

## Board Images - scheduled for next release

Some time ago I've added some board images for IDE.
But those images suitable for web and useless in GUI.

Seems fritzing have [board images I want](https://github.com/fritzing/fritzing-parts) —
[converted from Eagle .brd files](https://github.com/fritzing/eagle2fritzing),
with correct pins as svg objects, with xml descriptions and so on.
Licensing is also suitable — seems those images is CC-BA.

### Playground for Arduino pro mini

Currently board pin labels have some _imperfections_. 

<link type="text/css" href="embed.css"/>
<script type="text/javascript" src="embed.js"></script>

<div>

<select id="boardId" onchange="boardChanged()">
<option value="pro">Arduino pro mini</option>
<option value="lpmsp430g2553">Launchpad MSP430G2</option>
</select>
</div>

<object id="boardImage" data="pro.svg" type="image/svg+xml" style="height: 340px; margin: 0px 50px;">
	<!--img src="yourfallback.jpg" /-->
</object>
<div>
	<button onclick="showLabels()">all</button>
	<button onclick="showLabels({spi: true})">without spi</button>
	<button onclick="showLabels({pcint: true})">without pcint</button>
</div>

### Work in progress

Currently I have:

* script to display board pin labels for one board;
* limited pin description for one board

TODO:

* optimize description format;
* check all other board images;
* convert descriptions from fritzing;
* verbosity level:
   * digital + analog + bus;
   * digital + analog + interrupt;
   * processor pins + flags
   * selectable
* flag pins (pwm, analog read or write).


### Other boards

RFduino also have board image for fritzing. Licensing is unknown — https://goddess-gate.com/projects/en/arduino/rfduinofritzing

------------------------------

[due vector pinout](http://forum.arduino.cc/index.php?topic=132130.0)
