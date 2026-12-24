# ESP32 pixel lights

A phone-controlled 300-pixel strip with a live matrix preview. Open **Lights.html** locally and press Start to try it without hardware.

Tree + Snow | Rainbow | Scrolling text
:--:|:--:|:--:
![Tree and snow](docs/winter.png) | ![Rainbow](docs/rainbow.png) | ![Text](docs/text.png)

Pick an effect, drag to paint, import a photo or logo, or save a still in browser storage. Test steps through physical LEDs. The browser streams frames: keep it open. Output clears after two seconds without frames. Off means black, not disconnected power.

## Rebuild on a C3 Super Mini (4 MB)

Install Python and PlatformIO Core. From this directory:

```sh
python prepare.py
pio run -e c3
pio device list
# replace COM19 with the verified target; this replaces its firmware
pio run -e c3 -t upload --upload-port COM19
```

Join `Christmas-C3` with the password generated locally in `src/credentials.h`. Keep the connection without internet. Open `http://192.168.4.1`. The original board keeps its existing password unless reflashed. No credentials are tracked.

## Bench notes

- Working setup: USB-powered C3; separate 5 V strip supply; shared ground. GPIO 4 through 330 ohms near first DI. Keep data short. Direct 3.3 V worked here; use a fast 5 V AHCT buffer if required. Verify input labels and backup pin termination for your strip, not wire colors. Exact chipset unknown. Do not tie positive rails together: the shared-power attempt suffered voltage collapse.
- Unroll first. Verify voltage and polarity. Fuse the positive lead near the supply for the wiring and expected load. Start with Test at low brightness. Colors looked correct at low brightness; high-brightness pink tint unresolved. Measure voltage at both ends under load before scaling. Output capped at 12/255 per channel, not a current regulator.

## Reuse

- Edit **Lights.html** (authoritative UI, effects and mapping), rerun `python prepare.py`, then rebuild. `pixels.js` is the earlier standalone frame and packet helper, not the active transport. `uv run --with playwright python test.py` runs browser checks and refreshes screenshots using installed Edge.
- Start top left, first row right, next row left. Choose 20×15 or 30×10. An unmounted strip shows fragments. Verify with a single moving pixel before cutting.
- For more strips update dimensions, pixel limits and mapping in HTML together with the count and POST length in `src/main.cpp`. `/frame` takes six hex characters per pixel in RGB order; firmware outputs GRB at 800 kHz. Reassess refresh rate, power injection and separately fused branches before adding pixels. Do not parallel supply positives.
