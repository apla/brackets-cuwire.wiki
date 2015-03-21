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

### Code build features -> see at cuwire wiki

#### Multiple cursors — use <span class="key">Control</span>+<span class="key">B</span> (<span class="key">⌘</span>+<span class="key">B</span> on Mac)

![QuickEdit](feature-multiple-cursors.gif)

### [Serial port monitor](FeaturesSerialMon)

![Serial monitor](brackets-cuwire-serial-monitor.gif)

## [board images](BoardImages)



 * Compilation and Upload
 * Board images
 * Multiple sketches in one project

You'll get a gialog with sketch selection if you have more than one sketch
in current project. If you're editing file within sketch folder, this sketch
will be automatically selected when compile or upload

 * Serial monitor

Serial port shows board name along with port name if board connected.
On upload `.ino` file parsed and scanned for baudrate. When you open serial monitor,
correct baudrate will be set.

 * You can set non standard Arduino IDE location via preferences
 * Modern IDE features

Quick edit, jump to function definition, function list in current file.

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
