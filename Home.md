---

layout: wiki-gui-page
title:  "GUI pages"
permalink: /gui/

---

# cuwire plugin for brackets

## Requirements

cuwire plugin require to have installed:

 * [Arduino IDE 1.5 or later](http://arduino.cc/en/Main/Software)
 * [Brackets](http://brackets.io)

## Install

>Proxy users can install latest release from [releases page](https://github.com/apla/brackets-cuwire/releases)

Click on the lego icon on right panel and open Brackets plugin manager.
Then enter `cuwire` in the search field and press install.

![install plugin]({{ site.baseurl }}/images/brackets-plugin-install.png)

After installation, you'll see round orange icon on brackets sidebar.
Click on this icon and you will get an access to cuwire panel.

![cuwire panel]({{ site.baseurl }}/images/brackets-plugin-panel.png)

Using this panel you can select target board to compile sketch and
target port to upload firmware. Gear icon allow you to set custom location
for Arduino IDE and some other params.

You can see detailed guide at [GUI guide]({{ site.baseurl }}/gui/Usage)
section of documentation

## [Features](Features)

## Upcoming

### [libclang](FeaturesCompletion)

 * Code completion
 * Better syntax highlight

### Library management interface

### Hardware platform management

### Using examples

### Board images usability

 * Show pin
 * Show bus pins (UART, SPI, I2C and other)