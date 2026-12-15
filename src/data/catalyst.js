// FRC Catalyst — the library Team 5805 students write, and the tools around it.
//
// Every claim here is checked against the sources, not remembered. When something changes, update it
// from the source, not from this file:
//   library      github.com/TomAs-1226/FrcCatalyst — README on `main` (2.x; 1.x moved to branch `1.x`),
//                docs/versions.md, CHANGELOG, the v2.0.0 and v2.0.1 releases, LICENSE
//   Console      github.com/TomAs-1226/CatalystConsole — README, CHANGELOG, releases
//   App          github.com/TomAs-1226/CatalystApp — README, releases
//   Arc          github.com/TomAs-1226/CatalystArc — README (Rev D)
// Checked 2026-12-15. We write Catalyst, so this page speaks for it plainly — and states only what the
// sources above show, plus the team's own decisions (the 1.x sunset is ours to announce).

export const catalyst = {
  name: 'FRC Catalyst 2.0',
  family: 'FRC Catalyst',
  version: '2.0',
  kicker: 'Systemcore · WPILib 2027 · Commands v3',
  // The 2.0 banner's own line (docs/assets/banner.svg on upgrade/alpha-7).
  motto: 'Different computer, same library.',
  release: { version: '2.0.1', note: 'Released · on JitPack' },
  // The library's own one-line description (README, upgrade/alpha-7), with what 2.0 is for.
  tagline: 'The whole-robot library for FRC, on CTRE Phoenix 6 — rebuilt for Systemcore.',
  description:
    'Mechanisms, swerve, a state machine for the entire robot, physics, autonomy and telemetry — configured through builders, not rewritten every season. We write it, and every team can use it free.',
  license: 'MIT',
  repoUrl: 'https://github.com/TomAs-1226/FrcCatalyst',
  // 2.0 is the line we build on; its docs are at the site root (and still at /beta/), 1.x's at /v1/.
  docsUrl: 'https://tomas-1226.github.io/FrcCatalyst/',
  legacyDocsUrl: 'https://tomas-1226.github.io/FrcCatalyst/v1/',
  // What comes after 2.0.1: on `main`, additive, not released (README, docs/versions.md).
  next: {
    name: 'Horizon',
    version: '2.5.0',
    note: 'In development on main: it only adds to 2.0.1, and is not released yet.',
    url: 'https://tomas-1226.github.io/FrcCatalyst/horizon.html',
  },
  versionsUrl: 'https://tomas-1226.github.io/FrcCatalyst/versions.html',
}

/* 2.0 in four numbers, each from the sources above: the API audit, the mechanism types in
   frc/lib/catalyst, CANBusPlanner's buses, and the docs site's tools. */
export const catalystGlance = [
  { value: '974 / 986', label: 'public methods kept their names from 1.x' },
  { value: '10', label: 'mechanism types, each configured through a builder' },
  { value: '5', label: 'CAN buses planned around their controllers' },
  { value: '13', label: 'browser tools for 2.0, no install' },
]

/* 1.x is being retired. Shown on the Catalyst page under the hero, and echoed on the 1.x card. */
export const catalystSunset = {
  title: 'Catalyst 1.x is being sunset.',
  lead: 'Still on a roboRIO this season?',
  body: 'Catalyst 1.x gets no updates after this offseason ends — no fixes, no new features. It stays installable as it is, but every new robot should start on 2.0, and everything we build from here is 2.0.',
}

/* What a team can install today: 2.0 first, because that is where Catalyst is going. */
export const catalystLines = [
  {
    id: 'beta',
    label: 'Catalyst 2.0',
    version: '2.0.1',
    title: 'FRC Catalyst 2.0, for Systemcore',
    platform: ['Systemcore', 'WPILib 2027 alpha-7', 'Java 25', 'Commands v3', 'Phoenix 6 26.70'],
    note:
      'A new computer, a new JVM and a new command framework — and 974 of 986 public methods kept their names. Its release candidate drove Numbers through CAMIS 2026. The platform under it (WPILib 2027, Systemcore OS) is still prerelease.',
    // The address keeps /beta/ on purpose: robots already on it find each new 2.x release there.
    vendordep: 'https://tomas-1226.github.io/FrcCatalyst/beta/vendordep/FrcCatalyst.json',
    docs: 'https://tomas-1226.github.io/FrcCatalyst/',
  },
  {
    id: 'stable',
    label: 'Legacy · sunsetting',
    version: '1.12.0',
    title: 'Catalyst 1.x, for the roboRIO',
    platform: ['roboRIO', 'WPILib 2026', 'Java 17', 'Phoenix 6'],
    note: 'For robots still on the roboRIO this season. No updates after this offseason ends — plan the move to 2.0.',
    vendordep: 'https://tomas-1226.github.io/FrcCatalyst/vendordep/FrcCatalyst.json',
    docs: 'https://tomas-1226.github.io/FrcCatalyst/v1/',
  },
]

/* What is in 2.0, by the names the code uses (frc/lib/catalyst on main). */
export const catalystPillars = [
  {
    title: 'Ten mechanism types',
    body: 'Elevators, arms, turrets, flywheels, rollers, winches, claws, differential wrists, pneumatics and servos — with named positions, simulation, telemetry and safety limits built in, and motion profiles on the ones that travel.',
    names: ['LinearMechanism', 'RotationalMechanism', 'TurretMechanism', 'FlywheelMechanism'],
  },
  {
    title: 'Physics Core',
    body: 'Wheel and IMU velocity fused with a confidence, slip scoring, tipping margin and impact detection. Strictly advisory: it informs, it never drives.',
    names: ['PhysicsCore'],
  },
  {
    title: 'Shooting on the move',
    body: 'A solver for where to aim while the robot is moving, and a governor that slows the drive just enough for the shot to land.',
    names: ['AimingSolver', 'AimSpeedGovernor', 'HeadingTracker'],
  },
  {
    title: 'Systemcore, first class',
    body: 'Five CAN buses planned around their shared controllers, the controller reporting its own health, and both IMUs fused.',
    names: ['CatalystCANBus', 'CANBusPlanner', 'SystemCoreStatus', 'DualIMU'],
  },
  {
    title: 'OpModes and the Driver Station',
    body: 'Autos as annotated classes the 2027 Driver Station lists by name, and the robot’s status shown on the Driver Station itself.',
    names: ['CatalystOpMode', 'DriverBoard'],
  },
  {
    title: 'A robot that describes itself',
    body: 'One line declares the robot’s spec sheet, and Catalyst Console reads it: the frame drawn to scale, every motor and camera accounted for.',
    names: ['RobotIdentity'],
  },
]

/* The two capabilities shown live on the page, run on Numbers (src/components/catalyst/demos.js). */
export const catalystDemos = {
  autonomy: {
    kicker: 'Autonomy 2.0 · Situation, CycleCore, TaskArbiter',
    title: 'It decides — and tells you why.',
    body: 'Catalyst’s autonomy reads the match, picks the next job and hands back a decision with its reason: line up, collect, score. Here it is acted out on Numbers’ CAD — one clean pass through the FUEL, then firing on the move with the hood solved from range. Every decision is advice the robot acts on, never a lock on the driver.',
    note: 'A simulation drawn on Numbers’ CAD, acting out how the autonomy decides. The FUEL it scores rolls back out of the HUB and lands somewhere new each cycle.',
  },
  states: {
    kicker: 'Superstructure · a state machine for the whole robot',
    title: 'Nothing moves until the robot agrees.',
    body: 'Declare the states and the transitions between them once. Ask for one you never declared and it is refused, with the reason. A state counts as reached when the mechanisms get there — the hopper out, the hood on angle, the flywheel at speed — not when a timer runs out.',
  },
}

/* The README's quick start (2.x), trimmed: two of its named positions are left out. */
export const catalystExample = {
  caption: 'From the README, trimmed. Most of these have defaults — this is what the builder can carry, not what it needs.',
  code: `LinearMechanism elevator = new LinearMechanism(
    LinearMechanism.Config.builder()
        .name("Elevator")
        .motor(13)
        .follower(14, true)
        .motorType(MotorType.KRAKEN_X60)
        .gearRatio(10.0)
        .drumRadius(0.0254) // 1 inch
        .stages(2) // 2-stage cascade
        .range(0.0, 1.2) // meters
        .mass(5.0) // kg
        .pid(50, 0, 0.5)
        .gravityGain(0.35)
        .motionMagic(2.0, 4.0, 20.0)
        .currentLimit(40)
        .reverseLimitSwitch(0, true) // DIO 0, auto-zero
        .maxTemperature(70) // safety cutoff
        .position("STOW", 0.0)
        .position("HIGH", 1.1)
        .build()
);

elevator.setDefaultCommand(elevator.holdPosition());
operatorController.a().onTrue(elevator.goTo("HIGH"));`,
}

/* Catalyst Console — the dashboard. Screenshots are the real app on its own demo data. */
export const catalystConsole = {
  name: 'Catalyst Console',
  version: '2.1.2',
  platforms: 'Windows x64 · macOS',
  lede: 'The driver-station dashboard that watches a Catalyst robot run — built on three rules: it never controls the robot, nothing it does may impede driving, and it never invents a number.',
  shots: [
    {
      src: 'photos/catalyst/console-park.jpg',
      alt: 'Catalyst Console’s Park view: Team 5805’s robot on a studio stage with callouts for vision and drivetrain, battery voltage, and match, autonomous, health and pre-match check cards.',
      caption: 'Park — the robot before a match, drawn from its own CAD, with what matters called out.',
    },
    {
      src: 'photos/catalyst/console-field.jpg',
      alt: 'Catalyst Console’s Drive dashboard mid-autonomous: the robot on the field, match timer, hub activation, swerve module speeds, Physics Core, shooter and battery tiles.',
      caption: 'Drive — once the robot enables: the field, the hub schedule, the drive, Physics Core and the shot.',
    },
  ],
  features: [
    'The robot in 3D from its own CAD, posed live from telemetry',
    'REBUILT hub activation, worked out from the game manual and FMS',
    'Live tuning, CAN bus and Driver Station log views',
    'Physics Core, Systemcore and battery health at a glance',
  ],
  note: 'Screens show the app’s built-in demo data. The gear letters top left — D A T U — are Disabled, Autonomous, Teleop and Utility.',
  url: 'https://github.com/TomAs-1226/CatalystConsole/releases/latest',
}

export const catalystApp = {
  name: 'Catalyst App',
  version: '2.9.2',
  platforms: 'Windows · macOS',
  lede: 'Installs Catalyst into a WPILib project and carries the design-time tools offline: Builder, PID Tuner, Motion Magic, Wiring, CAN IDs, Aiming, Auto, State Machine and more — plus an MCP server so coding agents can read a project, and write only when a team allows it.',
  url: 'https://github.com/TomAs-1226/CatalystApp/releases/latest',
}

export const catalystTools = {
  name: 'Browser tools',
  lede: 'Thirteen single-file tools for 2.0 on the docs site, no install — a mechanism builder, PID and motion-profile tuners, CAN ID and wiring planners, an auto builder and more.',
  url: 'https://tomas-1226.github.io/FrcCatalyst/tools/',
}

/* Catalyst hardware: the boards. Arc's facts are from its README (Rev D); Ion's from its design audit
   (AUDIT.md, rev A build a17, 2026-12-13), whose design files are not published yet. Neither board has
   been powered, and the copy must keep saying so until bench bring-up has passed. Arc's price is the
   team's (December 2026); Ion has none until the team sets one. Ordering: by email to the team. */
export const catalystBoards = {
  title: 'Catalyst, in copper.',
  lede: 'The library runs the robot. The boards give it more to work with: designed by our team, built for robots running Catalyst 2.0 — and you can order them from us.',
  order: {
    email: 'robotics@smhs.org',
    subject: 'Catalyst boards',
    label: 'Order from Team 5805',
    note: 'Email us with the board and how many. We reply with where the next batch stands.',
  },
  boards: [
    {
      id: 'arc',
      name: 'Catalyst Arc',
      mark: 'Mk I',
      rev: 'Rev D',
      role: 'Sensor co-processor',
      price: '$150',
      priceNote: 'per board',
      line: 'A small Linux board that tells the robot where it is. It runs from the robot’s power, carries its own gyro and accelerometer, reads eight digital sensors and an analog one, takes a USB camera, and reports to Systemcore or a roboRIO over Ethernet, CAN FD or USB.',
      specs: [
        { k: 'Board', v: '94 × 58 mm, 4 layers' },
        { k: 'Processor', v: 'Rockchip RK3506G2, running Linux' },
        { k: 'On board', v: 'Gyro and accelerometer' },
        { k: 'Sensors', v: '8 digital ports in roboRIO DIO order, 1 analog, Qwiic, optical flow' },
        { k: 'Links', v: 'Ethernet 10/100 · CAN FD · USB-C · USB camera' },
        { k: 'Power', v: '6.5–20 V, from a PDH or VRM output' },
      ],
      limit: 'A sensor hub, not a vision computer.',
      status: 'The first boards were ordered on December 12, 2026. Until they arrive and pass bench bring-up, everything about Arc is checked in software only.',
      views: ['Angle', 'Top'],
      licence: 'Open hardware · CERN-OHL-P v2',
      url: 'https://github.com/TomAs-1226/CatalystArc',
      shots: [
        { src: 'photos/catalyst/arc-angle.webp', w: 1200, h: 898, alt: 'Catalyst Arc Mk I, rendered at an angle: a black four-layer board with a green six-way screw terminal, a row of three-pin sensor headers, the processor under a shield outline, a microSD slot and an Ethernet footprint. The silkscreen reads Catalyst Arc Mk I, 5805, and "Caution: may become self-aware".' },
        { src: 'photos/catalyst/arc-top.webp', w: 1200, h: 803, alt: 'Catalyst Arc Mk I from above, showing its labelled power rails, sensor ports 1 to 8 and A, the Qwiic and camera connectors, and the Catalyst bolt.' },
      ],
    },
    {
      id: 'ion',
      name: 'Catalyst Ion',
      mark: 'Mk I',
      rev: 'Rev A',
      role: 'Network + CAN co-processor',
      coming: true,
      line: 'The robot’s network, with a Linux computer in the middle of it. A five-port gigabit Ethernet switch, CAN FD, two USB ports and a fan header on one board, built to work alongside Arc.',
      specs: [
        { k: 'Board', v: '100 × 90 mm, 6 layers' },
        { k: 'Processor', v: 'Allwinner H616, 512 MB, boots from microSD' },
        { k: 'Network', v: '5-port gigabit Ethernet switch' },
        { k: 'Robot bus', v: 'CAN FD, with a switchable terminator' },
        { k: 'USB', v: '2 × USB-A host · USB-C for bench power and flashing' },
        { k: 'Power', v: '7–20 V, reverse-polarity, surge and fuse protected' },
      ],
      limit: 'Runs with stick-on heat sinks and a fan in its case.',
      status: 'Designed and fully routed, not built yet. We plan to make the first boards at the start of the 2027 season, once we know what the robot needs, and the design may change before then.',
      views: ['Angle', 'Top'],
      shots: [
        { src: 'photos/catalyst/ion-angle.webp', w: 1200, h: 947, alt: 'Catalyst Ion Mk I, rendered at an angle: a black board with five Ethernet jacks along the back edge, two heat sinks over the processor and switch chips, two USB-A ports, a USB-C port, a microSD slot and a green six-way screw terminal.' },
        { src: 'photos/catalyst/ion-top.webp', w: 1200, h: 1153, alt: 'Catalyst Ion Mk I from above, its silkscreen labelled Gigabit switch, Yes we can FD, ports ETH1 to ETH5, USB1 and USB2, and SMbly Required 5805.' },
      ],
    },
  ],
}
