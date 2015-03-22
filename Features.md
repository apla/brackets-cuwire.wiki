---

layout: wiki-gui-page
title:  "IDE features"
permalink: /gui/Features/

---

## Features

### IDE features

#### Inline editor at cursor position — use <span class="key">Control</span>+<span class="key">E</span> (<span class="key">⌘</span>+<span class="key">E</span> on Mac)

![QuickEdit](brackets-cuwire-quick-edit.gif)

#### Symbol navigation for current file

![Symbol navigation](feature-symbol-navigation.png)

#### Multiple cursors — use <span class="key">Control</span>+<span class="key">B</span> (<span class="key">⌘</span>+<span class="key">B</span> on Mac)

![QuickEdit](feature-multiple-cursors.gif)

### [Serial port monitor](FeaturesSerialMon)

Click on a button with serial port name to open the serial monitor.

Serial port shows board name along with port name if board connected.
On upload `.ino` file parsed and scanned for baudrate. When you open serial monitor,
correct baudrate will be set.

![Serial monitor](brackets-cuwire-serial-monitor.gif)

### [Board images](BoardImages)

Board image and settings menu is available when you click on a board name.

### Arduino project support

 * [Code build process](/cli/Build)
 * [WIP] Create new sketch from example
 * [WIP] Create empty sketch
 * Compilation and Upload
 * Multiple sketches in one project
 * You can set non standard Arduino IDE location via preferences

You'll get a gialog with sketch selection if you have more than one sketch
in current project. If you're editing file within sketch folder, this sketch
will be automatically selected when compile or upload

## TODO

### Examples
Searchable examples

### Libraries
Search and add libraries without IDE reload

### IDE features
[Code completion](FeatureCompletion), compilation errors highlight in code

### External programmer support

### Bootloader burn

### Additional hardware toolchain installation
