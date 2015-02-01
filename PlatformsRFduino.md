---

layout: wiki-gui-page
permalink: /gui/PlatformsRFduino/

---


# Platforms
## RFDuino

[Installation instructions](http://www.rfduino.com/product/rfd22102-rfduino-dip/) for RFDuino recommend to patch Arduino IDE folder. Please, don't do it. You can follow [updated instructions](https://github.com/garthberry/RFduino/blob/3630e82367f5db31554c6cb69b51d3f61edda55c/README.md) and then patch `platform.txt` by replacing

```
tools.RFDLoader.path={runtime.ide.path}/hardware/arduino/RFduino
```

by

```
tools.RFDLoader.path={runtime.platform.path}
```
