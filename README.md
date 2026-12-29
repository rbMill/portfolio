# Rei Benedict L. Millano: Engineering Portfolio

Fourth-year Electronics Engineering student at Batangas State University, graduating in 2027. I take devices from circuit and firmware to a finished 3D printed enclosure, and I lead the hardware work of a RISC-V processor capstone on FPGA.

**[Open the website](https://rbmill.github.io/portfolio/)** | [Resume (PDF)](Millano_Rei_Benedict_Resume.pdf) | [Portfolio (PDF)](Millano_Rei_Benedict_Portfolio.pdf) | [LinkedIn](https://www.linkedin.com/in/rei-benedict-millano-067442312/) | rbmillano97@gmail.com

| Project | My part | Status and evidence |
| --- | --- | --- |
| [Preemptive multitasking on RISC-V](#preemptive-multitasking-on-risc-v) | Project lead, hardware | In development. 12,057 block-level checks, 0 errors |
| [ADEN 2.5 attendance device](#aden-25-attendance-device) | Firmware, interface, enclosure | Built and tested. 118 of 119 entries logged |
| [DPCM image compressor](#dpcm-image-compressor) | Team member | Simulated. 52.96 dB PSNR on a test image |
| [4-bit comparator board](#4-bit-comparator-board) | Schematic and PCB layout | Fabricated, assembled and powered |
| [RC car and wireless controller](#rc-car-and-wireless-controller) | Design, firmware, build | Built |
| [HarvestGuard fruit monitor](#harvestguard-fruit-monitor) | Casing design and soldering | Built. 1st runner-up, STM32 Hackathon 2026 |
| [Battery monitor](#battery-monitor) (on-the-job training) | Firmware, protoboard, casing | Prototype completed |
| [HandyShopy bag carrier](#handyshopy-bag-carrier) | One of two designers | Working prototype |

## Preemptive multitasking on RISC-V

The capstone adds a hardware timer interrupt and a small round-robin kernel to an existing RV32G processor, so that running programs can take turns.

A block test showed that the inherited timer-pending bit stayed at 1 after the timer output went low. A one-line correction in the CSR module cleared it, and the test went from one failure in three checks to three passes.

![Pending bit before and after the correction](images/timer-pending-bit.svg)

The core has not run on the FPGA board yet. The testbenches and interrupt fixes were developed with AI assistance. The base processor is the work of Dimayuga, Ilao, Manalo and Montenegro (2026).

[Repository and test evidence](https://github.com/rbMill/star-platinum-the-world-riscv-fpga-preemptive-rtos)

## ADEN 2.5 attendance device

A self-contained attendance recorder built around an ESP32-S3 by a team of five. Students enter their student code on the touchscreen. The NFC module is installed, but card reading does not work yet because of driver problems. The firmware uses a state machine, filters touch input over ten samples, and saves each record to flash memory before sending it by Wi-Fi.

| Breadboard | Internal frame | Finished device |
| --- | --- | --- |
| ![Breadboard stage](images/aden-breadboard.jpg) | ![Internal frame](images/aden-frame.jpg) | ![Finished enclosure](images/aden-finished.jpg) |

| Test (team report) | Trials | Passed | Rate |
| --- | ---: | ---: | ---: |
| Attendance logging | 119 | 118 | 99.2% |
| Rejection of repeated entries | 11 | 11 | 100% |
| Touch interface response | 30 | 30 | 100% |
| Motion sensor wake-up | 20 | 18 | 90% |
| Wi-Fi transmission | 10 | 9 | 90% |

## DPCM image compressor

A Verilog compressor by a team of five that stores the difference between neighbouring pixels. It processes three color channels in parallel with a two-cycle delay. It reached 52.96 dB PSNR on one 100 x 100 image in simulation and met timing in Vivado. It was not demonstrated as a complete system on the board.

## 4-bit comparator board

A two-layer KiCad board, fabricated through JLCPCB, that displays and compares two values from -7 to 7 using 74LS logic.

![Comparator board under power, A = 6 and B = -1](images/comparator-running.jpg)

Known bug: the comparison is wrong for some negative inputs. A fix is planned for a later version.

## RC car and wireless controller

A car with omnidirectional wheels and tank steering, driven by a separate ESP32 controller through ESP-NOW and BLE.

| Car | Controller parts | Controller |
| --- | --- | --- |
| ![Car chassis](images/rc-car.jpg) | ![Controller parts](images/controller-parts.jpg) | ![Controller](images/controller.jpg) |

## HarvestGuard fruit monitor

A monitor that uses STM32 edge AI boards to track fruit in transport and alert the driver. I designed and printed the casing and helped with soldering. The team was named first runner-up at ST Tech Day Philippines on 24 September 2026.

<img src="images/harvestguard-award.jpg" alt="Award board naming HarvestGuard as first runner-up" width="200">

## Battery monitor

An ESP32 device with two INA219 modules that tracks voltage, current and power while a battery charges or discharges through ceramic resistors.

<img src="images/battery-monitor.jpg" alt="Battery monitor electronics" width="480">

## HandyShopy bag carrier

A carrier with a shaped grip and five hooks on flexible printed links. School project by a team of five. Its maximum load has not been measured.

| Prototype | In use |
| --- | --- |
| ![Printed bag carrier](images/handyshopy.jpg) | ![Carrier holding three bags](images/handyshopy-use.jpg) |

## More builds

| Thesis drone, payload chassis | Printed helmet, trial fit | Sumo robot, from a kit |
| --- | --- | --- |
| ![Drone](images/drone.jpg) | ![Helmet](images/helmet.jpg) | ![Sumo robot](images/sumo-robot.jpg) |

## Circuits, boards and school builds

The handmade boards were designed in KiCad and etched in acid as team work. They link the ESP32 to stepper drivers in the elevator model, and to lights, servos and a motor driver in the jeepney model.

**Coin timer.** A class project modeled on a piso net: each button press adds 5 seconds to a countdown, up to 30 seconds. Implemented on the DE10-Lite and also built from 74-series logic ICs.

| Handmade PCB, etched | Toner removed | Soldered |
| --- | --- | --- |
| ![Etched board with toner](images/pcb-toner.jpg) | ![Copper tracks](images/pcb-copper.jpg) | ![Soldered underside](images/pcb-soldered.jpg) |

| DE10-Lite FPGA board, display demo | Lab bench | Multi-stage amplifier, team of three |
| --- | --- | --- |
| ![DE10-Lite showing 123456](images/de10-lite.jpg) | ![Oscilloscope and bench supply](images/lab-bench.jpg) | ![Amplifier in its case](images/amplifier.jpg) |

| Smoke detector electronics | Jeepney model | Elevator model |
| --- | --- | --- |
| ![ESP32 and particle sensor](images/smoke-electronics.jpg) | ![Jeepney model](images/jeepney-model.jpg) | ![Elevator model](images/elevator-model.jpg) |

| Pen plotter, exhibition | Foam-board car, exhibition |
| --- | --- |
| ![Pen plotter](images/pen-plotter.jpg) | ![Foam-board car](images/foam-car.jpg) |

## Awards

- 2026: 1st runner-up (2nd place), team, STM32 Hackathon, ST Tech Day Philippines
- 2025: 1st place, team, IECEP Regional Hackathon
- 2024: 1st place, team, IECEP Regional Math Olympiad

![ST Tech Day Philippines, 24 September 2026](images/st-tech-day.jpg)

## Education

Bachelor of Science in Electronics Engineering, Batangas State University, 2023 to 2027 (expected). General weighted average: 1.92, where 1.00 is the highest grade.

## About this site

`index.html`, `style.css` and `main.js` are the website: plain files, no build step. The header is Mayon above a field of sampaguita. Its sky follows the time in the Philippines, and the flowers on the project cards show how far each project has grown. `print/` is the page that the portfolio PDF is made from. Search for `TODO` in `index.html` to find the places for new project links and photos.
