// Catalyst hardware: the boards, for #/pcbs, each board's page and the order page.
//
// Sources, checked 2026-12-15. Keep every claim to what these say:
//   Arc    github.com/TomAs-1226/CatalystArc, README.md (Rev D). Price from the team, December 2026.
//   Ion    ~/dev/CatalystIon, AUDIT.md (rev A, build a17, 2026-12-13). Open source (team), files not posted yet.
//   Quark  ~/dev/CatalystQuark, tools/design_pod.py (parts and builds) and tools/art_quark.py (2026-12-14).
//          Open source too, files not posted yet.
// Stages from the team, 2026-12-15: Arc's first boards ordered, Ion in production, Quark in validation.
// Ion and Quark have no price until the team sets one; the costs in the design
// files are what one order of parts costs, not what we charge.
//
// Renders and 3D models: written from each board file by kicad-cli, with stand-in models for the parts
// KiCad's library has none for (docs/BOARDS.md). The 3D models are tools/board-models.mjs output.

export const hardware = {
  name: 'Catalyst hardware',
  title: 'Open-source boards for FRC robots.',
  lede: 'Three boards designed by Team 5805 for robots running Catalyst: Arc, a sensor co-processor; Ion, a network switch and CAN co-processor; and Quark, an optical odometry sensor. They are open source, and you can also order them from us.',
  email: 'robotics@smhs.org',
  open: [
    { t: 'The design files are free.', d: 'Schematics, board layouts and fabrication files. Anyone can have these boards made.' },
    { t: 'Why we sell them.', d: 'We order boards in batches, which brings the price down. If your team doesn’t have the money or the tools to get boards made, you can buy one from us for less than ordering one yourself.' },
    { t: 'Where the files are.', d: 'Arc is on GitHub under CERN-OHL-P v2. Ion’s and Quark’s files will be posted there too.' },
  ],
}

export const boards = [
  {
    id: 'arc',
    name: 'Catalyst Arc',
    short: 'Arc',
    mm: 94, // board width, for drawing the family to scale
    mark: 'Mk I',
    rev: 'Rev D',
    role: 'Sensor co-processor',
    stage: 'ordered',
    stageLabel: 'First boards ordered',
    price: 150,
    priceNote: 'per board, assembled',
    line: 'A Linux sensor co-processor for FRC robots.',
    about: [
      'Arc mounts next to Systemcore or a roboRIO and handles the sensors. It runs on robot power and has a built-in gyro and accelerometer, eight digital ports, one analog port, an optical-flow sensor header and a USB camera port. It sends data to the robot controller over Ethernet, CAN FD or USB.',
      'The digital ports use the roboRIO’s DIO pin order, so standard three-wire sensor cables plug straight in. The inputs are protected against common wiring mistakes like 12 V on a signal pin or a shorted sensor cable.',
    ],
    features: [
      { t: 'Runs Linux', d: 'Rockchip RK3506G2, powered from a PDH or VRM output (6.5–20 V).' },
      { t: 'Built-in IMU', d: 'LSM6DS3TR-C gyro and accelerometer on the board.' },
      { t: 'roboRIO-style ports', d: 'Eight digital ports in DIO order plus one analog port, for switches, beam breaks or up to four quadrature encoders.' },
      { t: 'Optical flow and Qwiic', d: 'A header for a PMW3901 or PAA5100 optical-flow sensor, plus a Qwiic port for I2C sensors.' },
      { t: 'Ethernet, CAN FD or USB', d: 'Talks to Systemcore or a roboRIO over Ethernet (NetworkTables), CAN FD or USB.' },
      { t: 'Wiring protection', d: 'Protected against 12 V on a signal pin, shorted sensor or camera cables, and reversed power. Sensor 5 V is current-limited.' },
    ],
    glance: [
      { k: 'Size', v: '94 × 58 mm' },
      { k: 'Processor', v: 'RK3506G2, Linux' },
      { k: 'Links', v: 'Ethernet · CAN FD · USB' },
      { k: 'Power', v: '6.5–20 V' },
    ],
    specs: [
      {
        title: 'Processor',
        rows: [
          ['Chip', 'Rockchip RK3506G2: three Cortex-A7 cores and a Cortex-M0'],
          ['Memory', '128 MB DDR3L, inside the package'],
          ['Storage', 'microSD, which it boots from'],
          ['Software', 'Linux'],
        ],
      },
      {
        title: 'Sensing',
        rows: [
          ['On board', 'LSM6DS3TR-C gyro and accelerometer'],
          ['Digital', '8 ports in roboRIO DIO order: switches, beam breaks, hall sensors, up to four quadrature encoders. 3.3 V or 5 V signals'],
          ['Analog', '1 port, 0–5 V'],
          ['Floor tracking', 'Optical-flow header for a PMW3901 or PAA5100 breakout, over SPI'],
          ['Expansion', 'Qwiic / STEMMA QT for I2C sensors'],
          ['Camera', 'USB-A host port for a USB (UVC) camera'],
          ['Battery', 'Voltage measured on board'],
        ],
      },
      {
        title: 'Links to the robot',
        rows: [
          ['Ethernet', '10/100, NetworkTables'],
          ['CAN', 'CAN FD with Systemcore, classic CAN at 1 Mbit/s with a roboRIO. Two H/L pairs to pass the bus through; a solder jumper adds the 120 Ω terminator'],
          ['USB-C', 'Appears as a USB network or serial device; also loads the first image'],
        ],
      },
      {
        title: 'Power and protection',
        rows: [
          ['Input', '6.5–20 V on the screw terminal, from a protected PDH or VRM output'],
          ['Protection', '2 A resettable fuse, reverse-polarity diode, surge clamp, static and surge protection on the sensor ports and CAN'],
          ['Sensor 5 V', 'Current-limited, 0.68 A for all nine ports together; a short does not reset the board'],
          ['Camera 5 V', 'Current-limited at 1.0 A'],
          ['Start-up', 'Power rails come up in the right order after every power interruption'],
        ],
      },
      {
        title: 'Board',
        rows: [
          ['Size', '94 × 58 mm, 4 layers'],
          ['Revision', 'Mk I, Rev D'],
          ['Licence', 'Open hardware, CERN-OHL-P v2'],
        ],
      },
    ],
    connectors: [
      ['Screw terminal', '6-way, 3.5 mm: 12 V, GND, CAN H, CAN L, CAN H, CAN L'],
      ['RJ45', 'Ethernet 10/100, with link and speed LEDs'],
      ['USB-C', 'Bench power, USB device, download port'],
      ['USB-A', 'Camera'],
      ['Ports 1–8, A', '3 pins each: GND at the board edge, 5 V, signal'],
      ['FLOW', '7 pins: 3V3, CS, SCK, MOSI, MISO, INT, GND'],
      ['QWIIC', 'JST SH 4-pin'],
      ['UART0', 'Linux console, 3.3 V'],
      ['Buttons', 'RESET and BOOT'],
    ],
    status: 'The first two Rev D boards were ordered on December 12, 2026. The design passed its schematic and layout checks, and each board gets tested on the bench before it goes on a robot.',
    licence: 'Open hardware · CERN-OHL-P v2',
    url: 'https://github.com/TomAs-1226/CatalystArc',
    model: { file: 'boards/arc.glb', mb: 2.1 },
    shots: [
      { src: 'photos/catalyst/arc-mk1-angle.webp', w: 1200, h: 888, label: 'Angle', alt: 'Catalyst Arc Mk I, rendered at an angle: a black board with a green six-way screw terminal, a block of three-pin sensor headers, the processor, a USB-A and a USB-C port, two buttons and an Ethernet jack. The silkscreen reads Catalyst Arc Mk I, 5805, and "Caution: may become self-aware".' },
      { src: 'photos/catalyst/arc-mk1-top.webp', w: 1200, h: 809, label: 'Top', alt: 'Catalyst Arc Mk I from above, showing its labelled power rails, sensor ports 1 to 8 and A, the Qwiic and camera connectors, the microSD slot, the Ethernet jack and the Catalyst bolt.' },
    ],
  },
  {
    id: 'ion',
    name: 'Catalyst Ion',
    short: 'Ion',
    mm: 100,
    mark: 'Mk I',
    rev: 'Rev A',
    role: 'Network + CAN co-processor',
    stage: 'production',
    stageLabel: 'In production',
    price: null,
    priceNote: 'Price coming soon',
    line: 'A gigabit network switch and CAN FD co-processor running Linux.',
    about: [
      'Ion combines a five-port gigabit Ethernet switch, a CAN FD controller and a Linux computer on one board. Plug Systemcore, the radio, Arc and a camera computer into it, and Ion’s processor is on both the robot network and the CAN bus.',
      'It is designed to work with Arc. It has six layers, heat sinks on the processor and switch, and a fan header, and it mounts in its own case.',
    ],
    features: [
      { t: 'Gigabit switch', d: 'Realtek RTL8367S with five gigabit Ethernet ports.' },
      { t: 'Linux computer', d: 'Allwinner H616, four cores and 512 MB, connected to the switch over RGMII.' },
      { t: 'CAN FD', d: 'MCP2518FD controller and TCAN3413 transceiver, with a switchable terminator.' },
      { t: 'USB', d: 'Two current-limited USB-A host ports, and USB-C for bench power and flashing.' },
      { t: 'Protected power input', d: '7–20 V screw terminal with reverse-polarity, surge and fuse protection.' },
      { t: 'Cooling', d: 'Heat sinks on the processor and switch, plus a 5 V fan header controlled by software.' },
    ],
    glance: [
      { k: 'Size', v: '100 × 90 mm' },
      { k: 'Processor', v: 'Allwinner H616, Linux' },
      { k: 'Network', v: '5-port gigabit switch' },
      { k: 'Power', v: '7–20 V' },
    ],
    specs: [
      {
        title: 'Processor',
        rows: [
          ['Chip', 'Allwinner H616, four Cortex-A53 cores'],
          ['Memory', '512 MB DDR3L at 667 MHz'],
          ['Storage', 'microSD, which it boots from'],
          ['Software', 'Linux, started by U-Boot'],
        ],
      },
      {
        title: 'Network',
        rows: [
          ['Switch', 'Realtek RTL8367S, five gigabit Ethernet ports'],
          ['To the processor', 'The switch’s RGMII extension port'],
        ],
      },
      {
        title: 'Robot bus and I/O',
        rows: [
          ['CAN', 'CAN FD: MCP2518FD controller and TCAN3413 transceiver, with a switchable terminator'],
          ['USB', 'Two USB-A host ports, current-limited'],
          ['USB-C', 'Bench power and flashing, from a 5 V supply of 1.5 A or more'],
          ['Fan', '5 V header; the fan can be switched from software'],
          ['Console', '3.3 V serial'],
        ],
      },
      {
        title: 'Power and cooling',
        rows: [
          ['Input', '7–20 V on a screw terminal, from a fused or breaker-protected channel of 10 A or less'],
          ['Protection', 'Reverse-polarity, surge and resettable fuse protection'],
          ['Cooling', 'Stick-on 14 × 14 mm heat sinks on the processor and the switch, and a fan in the case'],
        ],
      },
      {
        title: 'Board',
        rows: [
          ['Size', '100 × 90 mm, 6 layers'],
          ['Finish', 'Black solder mask, white print, gold (ENIG) pads'],
          ['Revision', 'Mk I, Rev A'],
        ],
      },
    ],
    connectors: [
      ['ETH1–ETH5', 'Gigabit Ethernet, through the switch'],
      ['Screw terminal', '12 V input and the CAN FD bus'],
      ['USB-A × 2', 'Host ports'],
      ['USB-C', 'Bench power and flashing'],
      ['microSD', 'Boot and storage'],
      ['Fan', '3-pin, 5 V'],
      ['Console', '3.3 V serial header'],
      ['Buttons', 'RESET and FEL (USB flashing mode)'],
    ],
    status: 'Rev A is in production. The design passed its schematic and layout checks, and every part was checked against its datasheet.',
    model: { file: 'boards/ion.glb', mb: 3.6 },
    shots: [
      { src: 'photos/catalyst/ion-angle.webp', w: 1200, h: 947, label: 'Angle', alt: 'Catalyst Ion Mk I, rendered at an angle: a black board with five Ethernet jacks along the back edge, two heat sinks over the processor and switch chips, two USB-A ports, a USB-C port, a microSD slot and a green six-way screw terminal.' },
      { src: 'photos/catalyst/ion-top.webp', w: 1200, h: 1153, label: 'Top', alt: 'Catalyst Ion Mk I from above, its silkscreen labelled Gigabit switch, Yes we can FD, ports ETH1 to ETH5, USB1 and USB2, and SMbly Required 5805.' },
    ],
  },
  {
    id: 'quark',
    name: 'Catalyst Quark',
    short: 'Quark',
    mm: 70,
    mark: 'Mk I',
    rev: 'Rev A',
    role: 'Optical odometry sensor',
    stage: 'validation',
    stageLabel: 'In validation',
    price: null,
    priceNote: 'Price coming soon',
    line: 'An optical odometry sensor that tracks the floor.',
    about: [
      'Quark points at the floor and measures how far the robot moves with an optical-flow sensor, so wheel slip doesn’t throw it off. It also has a gyro, a floor colour sensor and four white LEDs for lighting. A microcontroller on the board reads the sensors and reports the results.',
      'There are two versions of the same board. Quark connects over USB. Quark Pro adds a 12 V input, CAN FD and a laser height sensor, so it can connect straight to the robot’s CAN bus.',
    ],
    features: [
      { t: 'Optical flow', d: 'PixArt PMW3901 sensor tracks movement over the floor, independent of the wheels.' },
      { t: 'Built-in IMU', d: 'LSM6DS3TR-C gyro and accelerometer.' },
      { t: 'Floor colour sensor', d: 'VEML3328 colour sensor, plus four white LEDs controlled by the firmware.' },
      { t: 'Onboard processing', d: 'STM32G0B1 microcontroller reads the sensors and reports the results.' },
      { t: 'Two versions', d: 'Quark (USB) or Quark Pro (12 V input, CAN FD and a VL53L0X laser height sensor).' },
      { t: 'Qwiic and mounting', d: 'Qwiic port for I2C sensors. Four 10-32 mounting holes on a 2 × 1 inch pattern.' },
    ],
    glance: [
      { k: 'Size', v: '70 × 44 mm' },
      { k: 'Sensor', v: 'PMW3901 optical flow' },
      { k: 'Links', v: 'USB · CAN FD (Pro)' },
      { k: 'Mount', v: '8–15 cm above the floor' },
    ],
    builds: [
      { id: 'quark', name: 'Quark', note: 'USB, optical flow, gyro, floor colour' },
      { id: 'pro', name: 'Quark Pro', note: 'Adds 12 V input, CAN FD and laser height' },
    ],
    specs: [
      {
        title: 'Sensing',
        rows: [
          ['Floor tracking', 'PixArt PMW3901 optical-flow sensor, facing the floor'],
          ['Heading', 'LSM6DS3TR-C gyro and accelerometer'],
          ['Floor colour', 'VEML3328 colour sensor'],
          ['Height (Pro)', 'VL53L0X laser distance sensor'],
          ['Lights', 'Four white LEDs, switched by the firmware'],
        ],
      },
      {
        title: 'Processor',
        rows: [
          ['Chip', 'STM32G0B1 microcontroller'],
          ['Programming', 'USB-C, or the SWD pads'],
        ],
      },
      {
        title: 'Links',
        rows: [
          ['USB-C', 'Both builds: power and data'],
          ['CAN FD (Pro)', 'TCAN3413 transceiver on the robot bus, with a solder-jumper terminator'],
          ['Qwiic', 'JST SH 4-pin, for more I2C sensors'],
          ['Aux', 'Pads for 5 V, 3.3 V, serial and an analog input'],
        ],
      },
      {
        title: 'Power',
        rows: [
          ['Quark', '5 V from USB'],
          ['Quark Pro', '6.5–20 V on the screw terminal, with a fuse, reverse-polarity diode and surge clamp, or USB'],
        ],
      },
      {
        title: 'Board',
        rows: [
          ['Size', '70 × 44 mm, 2 layers'],
          ['Mounting', 'Four 10-32 holes on a 2 × 1 inch pattern'],
          ['Mounting height', '8–15 cm above the floor'],
          ['Revision', 'Mk I, Rev A'],
        ],
      },
    ],
    connectors: [
      ['USB-C', 'Power and data'],
      ['Screw terminal (Pro)', '6-way: 6.5–20 V, GND, CAN H/L × 2'],
      ['Qwiic', 'JST SH 4-pin'],
      ['SWD', '3V3, DIO, CLK, RST, GND pads'],
      ['AUX', '5V, 3V3, GND, TX, RX, A1 pads'],
    ],
    status: 'Rev A is in validation. Both versions are designed and routed.',
    model: { file: 'boards/quark.glb', mb: 0.9, note: 'The 3D model shows Quark Pro, with every part fitted.' },
    shots: [
      { src: 'photos/catalyst/quark-angle.webp', w: 1200, h: 856, label: 'Floor side', alt: 'Catalyst Quark Mk I, the side that faces the floor: the microcontroller, the optical-flow sensor, four white lights, a USB-C port and the silkscreen "Let there be 110 lux".' },
      { src: 'photos/catalyst/quark-back.webp', w: 1200, h: 830, label: 'Back', alt: 'The back of Catalyst Quark Mk I: a green screw terminal for 6.5 to 20 V and CAN FD, the Catalyst Quark wordmark, "Optical odometry sensor", a specification plate, a "works with Arc" badge and the 5805 lettering.' },
    ],
  },
]

export const boardById = (id) => boards.find((b) => b.id === id)

/* What the whole family has in common, for the overview page. */
export const familyFeatures = [
  { t: 'Runs on robot power', d: 'Arc, Ion and Quark Pro run from the robot’s 12 V, with reverse-polarity, surge and fuse protection.' },
  { t: 'Standard connections', d: 'Ethernet, CAN FD and USB, the same connections a robot controller has.' },
  { t: 'Systemcore and roboRIO', d: 'Built for Systemcore and WPILib 2027, and they work with a roboRIO too.' },
  { t: 'Works with Catalyst 2.0', d: 'Designed alongside the library, and usable from any robot code like any other co-processor.' },
  { t: 'Checked before it’s made', d: 'Each design passes its design-rule and schematic checks before boards are ordered.' },
  { t: 'Open source', d: 'The design files are free to use. Build your own or order from us.' },
]

/* One way to wire the family together, for the overview page. */
export const wiring = [
  { from: 'Quark', link: 'USB or CAN FD', to: 'Arc', note: 'floor odometry' },
  { from: 'Arc', link: 'Ethernet', to: 'Ion', note: 'heading, encoders, sensors' },
  { from: 'Ion', link: 'Ethernet', to: 'Systemcore', note: 'one network, one CAN bus' },
]

export const orderSteps = [
  { t: 'Pick your boards', d: 'Choose how many of each. Arc is $150; Ion and Quark can be reserved.' },
  { t: 'Send the order', d: 'The form writes the email for you. Nothing is charged on this site.' },
  { t: 'We reply', d: 'With availability, the total with shipping, and how to pay.' },
]

export const boardFaq = [
  ['Are these FRC legal?', 'Under the 2026 rules, a board like Arc counts as a custom circuit and an allowed co-processor when it is powered from a protected PDH or VRM output. Check the 2027 manual for your season.'],
  ['Do they need Catalyst?', 'No. They use Ethernet, CAN and USB like any co-processor. We design them to work with Catalyst 2.0.'],
  ['Can we build our own?', 'Yes. All three are open source. Arc’s files are on GitHub under CERN-OHL-P v2, and Ion’s and Quark’s will be posted there too. We sell boards for teams that don’t have the budget or the tools to get them made.'],
  ['What is the status?', 'Arc’s first boards have been ordered, Ion is in production and Quark is in validation.'],
]
