// Catalyst hardware: the boards, for #/pcbs, each board's page and the order page.
//
// Sources, checked 2026-12-15. Keep every claim to what these say, and keep saying what is unproven:
//   Arc    github.com/TomAs-1226/CatalystArc, README.md (Rev D). Price from the team, December 2026.
//   Ion    ~/dev/CatalystIon, AUDIT.md (rev A, build a17, 2026-12-13). Not published, so no design-files link.
//   Quark  ~/dev/CatalystQuark, tools/design_pod.py (parts and builds) and tools/art_quark.py (2026-12-14).
//          Not published either.
// Stages from the team, 2026-12-15: Arc's first boards ordered, Ion in production, Quark in validation.
// Ion and Quark have no price until the team sets one; the costs in the design
// files are what one order of parts costs, not what we charge.
//
// Renders and 3D models: written from each board file by kicad-cli, with stand-in models for the parts
// KiCad's library has none for (docs/BOARDS.md). The 3D models are tools/board-models.mjs output.

export const hardware = {
  name: 'Catalyst hardware',
  title: 'Boards for robots that run Catalyst.',
  lede: 'Catalyst runs the robot. These boards give it more to work with: a sensor hub, a network and CAN co-processor, and an optical odometry sensor. Designed by Team 5805, built for Systemcore and the roboRIO, and you can order them from us.',
  email: 'robotics@smhs.org',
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
    line: 'A small Linux board that tells the robot where it is.',
    about: [
      'Arc sits beside Systemcore or a roboRIO and does the sensing. It runs from the robot’s power, carries its own gyro and accelerometer, reads eight digital sensors and an analog one, takes an optical-flow floor sensor and a USB camera, and reports to the robot controller over Ethernet, CAN FD or USB.',
      'Its sensor ports are in the roboRIO’s DIO order, so ordinary three-wire sensor cables fit, and a quadrature encoder takes two of them. Every port is built for the wiring mistakes that happen in a pit: 12 V on a signal pin, a shorted sensor or camera cable, a 5 V adapter on the console.',
    ],
    features: [
      { t: 'Linux on the robot’s power', d: 'A Rockchip RK3506G2 running Linux, fed straight from a PDH or VRM output at 6.5–20 V.' },
      { t: 'Its own gyro', d: 'An LSM6DS3TR-C gyro and accelerometer on the board, read without a cable run across the robot.' },
      { t: 'Ports in roboRIO order', d: 'Eight digital ports in DIO order and one analog: switches, beam breaks, and up to four quadrature encoders on ordinary three-wire cables.' },
      { t: 'Floor tracking', d: 'A header for a PMW3901 or PAA5100 optical-flow sensor, and a Qwiic port for more I2C sensors.' },
      { t: 'Three ways to report', d: 'Ethernet with NetworkTables, CAN FD on the robot bus, or USB, to Systemcore or a roboRIO.' },
      { t: 'Built for the pit', d: '12 V on a signal pin, a shorted sensor or camera cable, reversed power: each is protected against, and the sensor 5 V is current-limited.' },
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
          ['Ethernet', '10/100, for NetworkTables, the way a vision co-processor reports'],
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
          ['Start-up', 'Power rails come up in Rockchip’s order after every interruption, not only from cold'],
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
    limits: [
      'A sensor hub, not a vision computer: roughly a Raspberry Pi 2 with one core fewer and an eighth of the RAM. Visual odometry from the USB camera is an experiment, not a feature.',
      'No magnetometer on the board; one can go on the Qwiic port.',
      'Under the 2026 manual it is a custom circuit and an allowed co-processor. Check the 2027 manual before relying on that.',
    ],
    status: 'Rev D is designed and checked in software: the schematic and board rule checks are clean, every net matches the schematic, and the power-up and fault cases are simulated. The first two boards were ordered on December 12, 2026. None has been powered yet; a bench bring-up procedure proves each part before a board goes on a robot.',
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
    line: 'The robot’s network, with a Linux computer in the middle of it.',
    about: [
      'Ion puts a five-port gigabit Ethernet switch, a CAN FD controller and a Linux computer on one board. Systemcore, the radio, Arc and a camera computer plug into one switch, and Ion’s own processor sits on the switch’s fast port, on the robot’s network and its CAN bus at once.',
      'It is built to work alongside Arc and is the bigger of the two: six layers, fine-pitch memory and a processor that needs heat sinks and a fan, which is why it gets its own case.',
    ],
    features: [
      { t: 'Five-port gigabit switch', d: 'A Realtek RTL8367S switch on the board: Systemcore, the radio, Arc and a camera computer on one network.' },
      { t: 'Linux in the middle', d: 'An Allwinner H616 with four cores and 512 MB, wired to the switch’s fast RGMII port.' },
      { t: 'CAN FD', d: 'An MCP2518FD controller and TCAN3413 transceiver on the robot bus, with a terminator you can switch in.' },
      { t: 'USB host ports', d: 'Two current-limited USB-A ports, and USB-C for bench power and flashing.' },
      { t: 'Protected 12 V input', d: 'Reverse-polarity, surge and resettable-fuse protection on a 7–20 V screw terminal.' },
      { t: 'Cooled', d: 'Heat sinks on the processor and the switch, and a 5 V fan header the software can switch.' },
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
    limits: [
      'Needs its heat sinks and a fan: without them the processor and switch run past their limits in a hot robot.',
      'Two settings can only be found on a real board: the memory drive strength, and a timing sweep on the switch-to-processor link, with 100 Mbit/s as the fallback.',
      'USB-C is for the bench only. On a robot, Ion runs from the 12 V terminal.',
    ],
    status: 'Rev A is in production: the first boards are being made. Before it went out, the rule checks found no errors, every net matched the schematic, and five independent checks compared every part with its datasheet.',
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
    line: 'A small board that watches the floor go by.',
    about: [
      'Quark looks down at the carpet. An optical-flow sensor tracks how far the robot has moved, a gyro tracks its heading, a colour sensor sees the floor, and four white lights keep the image bright. Its own microcontroller does the work and reports the result, so a robot gets odometry that does not slip with its wheels.',
      'It comes in two builds on the same board. Quark talks over USB. Quark Pro adds a 12 V input, CAN FD on the robot’s bus and a laser height sensor, so it can run without a computer next to it.',
    ],
    features: [
      { t: 'Odometry that does not slip', d: 'A PixArt PMW3901 optical-flow sensor tracks the carpet itself, not the wheels.' },
      { t: 'Its own heading', d: 'An LSM6DS3TR-C gyro and accelerometer beside the flow sensor.' },
      { t: 'Sees the floor', d: 'A VEML3328 colour sensor, and four white LEDs the firmware switches to keep the image bright.' },
      { t: 'Does the work itself', d: 'An STM32G0B1 microcontroller reads every sensor and reports the result.' },
      { t: 'Two builds', d: 'Quark on USB, or Quark Pro with a 12 V input, CAN FD and a VL53L0X laser height sensor.' },
      { t: 'Room to grow', d: 'A Qwiic socket for more I2C sensors, and four 10-32 holes on a 2 × 1 inch pattern.' },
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
    limits: [
      'Optical flow needs the lens clean and the board at its height: 8 to 15 cm above the floor.',
      'The base Quark needs a computer on USB. Quark Pro can sit on the CAN bus by itself.',
    ],
    status: 'Rev A is designed and routed, with parts lists for both builds, and is in validation now. The design may still change before its first batch.',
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
  { t: 'Made for robot power', d: 'Arc, Ion and Quark Pro run from the robot’s 12 V, with reverse-polarity, surge and fuse protection on the input.' },
  { t: 'Speaks the robot’s links', d: 'Ethernet, CAN FD and USB: the same links a robot controller already has.' },
  { t: 'Systemcore and roboRIO', d: 'Built for Systemcore and WPILib 2027, and wired to work beside a roboRIO too.' },
  { t: 'Built for Catalyst 2.0', d: 'Designed alongside the library, and usable from any robot code like any co-processor.' },
  { t: 'Checked before copper', d: 'Rule checks, a net-by-net comparison with the schematic and simulation, before a board is made.' },
  { t: 'From the team', d: 'Designed by Team 5805 and ordered straight from us.' },
]

/* One way to wire the family together, for the overview page. */
export const wiring = [
  { from: 'Quark', link: 'USB or CAN FD', to: 'Arc', note: 'floor odometry' },
  { from: 'Arc', link: 'Ethernet', to: 'Ion', note: 'heading, encoders, sensors' },
  { from: 'Ion', link: 'Ethernet', to: 'Systemcore', note: 'one network, one CAN bus' },
]

export const orderSteps = [
  { t: 'Pick your boards', d: 'Choose how many of each. Arc has a price; Ion and Quark can be reserved before theirs is announced.' },
  { t: 'Send the order', d: 'The form writes an email with everything in it. Nothing is paid or stored on this site.' },
  { t: 'We reply', d: 'With where the batch stands, the total with shipping, and how to pay.' },
]

export const boardFaq = [
  ['Are these FRC legal?', 'Under the 2026 manual a team-built board like Arc counts as a custom circuit and an allowed co-processor, powered from a protected PDH or VRM output. The 2027 manual was not out when we wrote this: check it for your season.'],
  ['Do they need Catalyst?', 'No. They speak Ethernet, CAN and USB like any co-processor. Catalyst 2.0 is what we design them for.'],
  ['Can we build our own?', 'Arc is open hardware: the design files are on GitHub under CERN-OHL-P v2, and you may build, change and sell it. Ion and Quark will be published once they have been built and proven.'],
  ['Where are they up to?', 'Arc’s first boards are ordered, Ion is in production and Quark is in validation. Every board is checked in software before it is made, and each board’s page says exactly how far it has got.'],
]
