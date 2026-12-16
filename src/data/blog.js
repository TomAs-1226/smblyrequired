// Build blog / news posts. Add a post at the top; `slug` drives the URL
// (#/blog/<slug>). `body` is an array of paragraphs. Keep it real.
export const posts = [
  {
    slug: 'catalyst-hardware',
    date: '2026-12',
    title: 'Catalyst hardware: Arc, Ion and Quark',
    tag: 'Engineering',
    author: 'Team 5805',
    photo: {
      src: 'photos/catalyst/quark-angle.webp',
      alt: 'A render of Catalyst Quark Mk I from the side that faces the floor: a small black board with a microcontroller, an optical-flow sensor, four white lights and a USB-C port',
      caption: 'Catalyst Quark Mk I, the newest of the three boards, as rendered from its design files',
    },
    excerpt:
      'Our boards have a home of their own on the site: Arc, Ion and a third, Quark, an optical odometry sensor. Each has a page with a 3D model you can turn, its full specification and where it stands, and you can order them from us.',
    body: [
      'Catalyst Arc was the first board. It is not the only one, and the boards now have a section of the site to themselves, under PCBs in the menu. Each board has its own page with a 3D model you can drag to turn, made from the same KiCad file as the board, alongside its full specification, its connectors, what is still unproven and how to order one.',
      'The third board is Catalyst Quark, a 70 by 44 millimetre optical odometry sensor. It looks down at the carpet: a PixArt PMW3901 optical-flow sensor tracks how far the robot has moved, a gyro tracks its heading, a colour sensor sees the floor and four white lights keep the image bright, while an STM32 microcontroller does the work and reports the result. It mounts 8 to 15 centimetres above the floor on four 10-32 screws.',
      'Quark comes in two builds on one board. The base build talks over USB. Quark Pro adds a 12 volt input, CAN FD on the robot’s bus and a laser height sensor, so it can sit on the robot without a computer next to it.',
      'Together the three cover a robot from the carpet to the controller: Quark watches the floor, Arc gathers every sensor, and Ion carries it all onto one network and one CAN bus with Systemcore. Each also works on its own.',
      'Arc’s first boards are on order. Ion and Quark are designed and routed but not built yet: we plan to make Ion’s first boards at the start of the 2027 season, and Quark has no date yet. Arc is $150 a board; Ion and Quark can be reserved now and get a price before their first batch. The order page writes the email for you, and nothing is paid on the site.',
    ],
  },
  {
    slug: 'catalyst-arc',
    date: '2026-12',
    title: 'Catalyst Arc: our first board',
    tag: 'Engineering',
    author: 'Team 5805',
    photo: {
      src: 'photos/catalyst/arc-angle.webp',
      alt: 'A render of Catalyst Arc Mk I: a black board with a green screw terminal, sensor headers, a microSD slot and the 5805 logo on the silkscreen',
      caption: 'Catalyst Arc Mk I, Rev D, as rendered from its design files',
    },
    excerpt:
      'Catalyst now has hardware. Arc is a small Linux board that sits beside Systemcore or a roboRIO and tells the robot where it is. The first boards are being made, and Catalyst Ion, a network and CAN co-processor, is next.',
    body: [
      'For a year Catalyst has been software: the library, the Console, the tools around them. Catalyst Arc is the first piece of Catalyst you can hold. It is a 94 by 58 millimetre, four-layer board that runs Linux on a Rockchip RK3506G2, and it is meant to sit next to the robot controller as a sensor co-processor.',
      'It runs from the robot’s power, carries its own gyro and accelerometer, reads eight digital sensors in the same pin order as the roboRIO’s DIO ports and one analog sensor, takes a USB camera and an optical-flow floor sensor, and reports to Systemcore or a roboRIO over Ethernet, CAN FD or USB. It is a sensor hub, not a vision computer.',
      'Arc reached revision D before a single board was made. Each revision answered a question about a board that lives on a robot rather than a bench: what happens on a brownout, on a shorted sensor cable, on 12 volts landing on a sensor pin at a competition, on a power interruption at the wrong moment. Every one of those was worked through on paper and in simulation, and the README lists what is still unproven.',
      'The first boards were ordered on December 12. When they arrive they go through bench bring-up before one goes near a robot, and we will post what we find, good or bad.',
      'Arc is open hardware under the CERN-OHL-P licence: the schematic, the board, the scripts that generate them and the fabrication files are all on GitHub. Teams that would rather not build their own can order one from us for $150 on the PCBs page.',
      'Arc is the first board in a series. The second, Catalyst Ion, is the robot’s network with a Linux computer in the middle of it: a five-port gigabit Ethernet switch, CAN FD, two USB ports and a fan header on a 100 by 90 millimetre, six-layer board, built to work alongside Arc. It is designed and fully routed, and we plan to make the first boards at the start of the 2027 season, once we know what the robot needs.',
    ],
  },
  {
    slug: 'catalyst-2-released',
    date: '2026-11',
    title: 'Catalyst 2.0 is released',
    tag: 'Software',
    author: 'Team 5805',
    excerpt:
      'Catalyst 2.0.0 shipped on November 5 as the final 2.x release for Systemcore, and 2.0.1 followed two weeks later, ready for new teams.',
    body: [
      'On November 5 we released Catalyst 2.0.0, the final release of the 2.x line for Systemcore and WPILib 2027. Its release candidate ran Numbers through CAMIS 2026 and the event before it, and what proved itself there came back into the library as Catalyst’s own code: a shot gate that fires only on camera evidence the wheels agree with, one camera leading on the target’s tags while scoring, and a vision-or-mark choice for where an auto starts.',
      'On November 19, 2.0.1 followed. It is a vetting pass for teams arriving in numbers: a fresh install from the published vendordep, the quick start compiled exactly as written, and a read of every package for the bugs a team would hit in its first week. Each fix has a regression test.',
      'The library is released; the platform under it, WPILib 2027 and the Systemcore OS, is still prerelease, and desktop tests are not the same as running on a robot. The 2.x vendordep address has not changed, so a robot already on 2.0 finds 2.0.1 where it already looks.',
      'The roboRIO line, 1.12.0, now lives on its own branch with its own documentation, and as we announced, it gets no updates after this offseason. Next on the 2.x line is Horizon, 2.5.0, in development now.',
    ],
  },
  {
    slug: 'fabworks-code-frc5805',
    date: '2026-12',
    title: 'Order from Fabworks, fund the team',
    tag: 'Sponsors',
    author: 'Team 5805',
    excerpt:
      'Our Fabworks code works differently from today: use code FRC5805 at checkout, and Fabworks will donate a percentage of all orders using this code to our team.',
    body: [
      'Fabworks, our title sponsor, has changed how our code works. FRC5805 no longer takes money off your order. Instead: use code FRC5805 at checkout. Fabworks will donate a percentage of all orders using this code to our team.',
      'You pay the normal price, and the team is supported by every order that carries the code. Enter it on each order: each one counts on its own.',
      'If you are an alum, a mentor or a parent whose job involves sheet metal, putting FRC5805 on your company’s Fabworks orders is one of the simplest ways to help a student robotics team. Thank you to Fabworks for standing behind us.',
    ],
  },
  {
    slug: 'beach-blitz-2026-most-improved',
    date: '2026-11',
    title: 'Most Improved at Beach Blitz',
    tag: 'Competition',
    author: 'Team 5805',
    photo: {
      src: 'photos/beach-blitz-2026-award.jpg',
      alt: 'Team 5805 students and mentors holding the Most Improved award at Beach Blitz 2026',
      caption: 'Beach Blitz 2026 · Capistrano Valley High School',
    },
    excerpt:
      'Three weeks after its first event, Numbers scored 720 points in a qualification match, made the playoffs with Alliance 8, and the team came home with the Most Improved award.',
    body: [
      'Beach Blitz, presented by the Gene Haas Foundation, ran October 30 to November 1 at Capistrano Valley High School in Mission Viejo, with 42 teams. It was Numbers’ second event, and a year after Exodus won it, we came back with a robot that had three more weeks of practice in it.',
      'Qualifications were up and down: we went 4–6 and finished 21st. But the high points were the highest we have ever posted. In our last qualification match Numbers and our partners 9408 and 5199 put up 720 points, and earlier we won 539 to 99 alongside 2122 and 3255.',
      'Teams 2710, 3128 and 4419 brought us into the playoffs as the second pick of Alliance 8. We lost our opening match to the first-seeded alliance and dropped into the lower bracket, then beat Alliance 6 597 to 516 to stay alive. Alliance 5 ended our run in round 4, 641 to 477.',
      'At the awards, the team was given the Most Improved award. It is an award for how far a team has come, and three weeks after Numbers played its first match, that is exactly the story we wanted to tell.',
      'Thank you to 2710, 3128 and 4419 for picking us, to the Beach Blitz volunteers and the Gene Haas Foundation, and to every family who came out to watch.',
    ],
  },
  {
    slug: 'thank-you-teddy',
    date: '2026-11',
    title: 'Thank you, Teddy',
    tag: 'Team',
    author: 'Team 5805',
    excerpt:
      'Teddy Bullockus, our Lead Mentor, is leaving the team. John Evans steps up as Lead Mentor.',
    body: [
      'After serving as our Lead Mentor, Teddy Bullockus is leaving Team 5805.',
      'A lead mentor’s work rarely shows up in a match score. It is the late nights in the shop, the questions that make a student find the answer themselves, the calm voice when a robot will not turn on an hour before queuing. Teddy gave this team all of that, and every robot and every student who came through the shop is better for it.',
      'Thank you, Teddy, for your time, your patience and your belief in what students can build. You will always be part of SMbly Required, and the door to the shop is always open.',
      'John Evans, already one of our mentors, becomes the team’s Lead Mentor, working alongside our Head Coach and Program Manager, Alexander Klatt.',
    ],
  },
  {
    slug: 'socal-showdown-2026',
    date: '2026-10',
    title: 'Numbers’ first event: SoCal Showdown',
    tag: 'Competition',
    author: 'Team 5805',
    robot: 'numbers',
    excerpt:
      'Numbers played its first matches at SoCal Showdown, ranked 16th of 42, and was picked by Alliance 7 for the playoffs.',
    body: [
      'SoCal Showdown, October 9–11 in El Segundo, was the first time Numbers played a real match. It is our build of Team 581’s REBUILT design, and the first competition robot we have run on Systemcore and Catalyst 2.0, so a lot was being tested at once.',
      'It held up. Numbers went 5–5 in qualifications and finished 16th of 42. Its best match was qualification 56, where with 687 and 5199 we won 503 to 153.',
      'Team 4141 captained Alliance 7 and picked 1197, then us, with 5285 as their fourth. In the double-elimination bracket we lost our first match to Alliance 2, then lost the next one to Alliance 6 by just seven points, 283 to 276. That was the end of our run, and it was close.',
      'We left with a list of what to fix, and a robot that had finally played. Thank you to 4141, 1197 and 5285, and to everyone who ran the event.',
    ],
  },
  {
    slug: 'numbers-socal-showdown-2026',
    date: '2026-10',
    title: 'Numbers is coming to SoCal Showdown',
    tag: 'Engineering',
    author: 'Team 5805',
    excerpt:
      'Our 2026 offseason robot debuts at SoCal Showdown, October 9–11 — a build of Team 581’s REBUILT design, running Catalyst 2.0 on FIRST’s new Systemcore controller.',
    body: [
      'Numbers is the fourth Book: our build of Team 581’s 2026 REBUILT design. Building another team’s proven robot is the fastest way we know to learn how a great machine works, and every subteam has a piece of it: mechanisms, electrical and programming are bringing it up together for its first event.',
      'It shoots from a 4 in stainless flywheel spun by four Kraken X60s, with a hood that ranges from 13 to 45 degrees. The hopper extends 300 mm with the intake on its front and holds about 60 FUEL.',
      'Under it all is Systemcore, FIRST’s next-generation controller, running FRC Catalyst 2.0 — the library our programmers write. Numbers is our first competition robot built for 2.0.',
      'You can turn it around on the Robots page, and on the home page it takes itself apart. Come and see it run at SoCal Showdown, October 9–11.',
    ],
  },
  {
    slug: 'catalyst-2-and-the-end-of-1x',
    date: '2026-10',
    title: 'FRC Catalyst 2.0 — and the end of 1.x',
    tag: 'Software',
    author: 'Team 5805',
    excerpt:
      'Catalyst 2.0 is where the library lives now. Catalyst 1.x gets no updates after this offseason ends.',
    body: [
      'FRC Catalyst 2.0 is our library rebuilt for Systemcore: a new computer, a new JVM and a new command framework. We kept the API teams already know — 974 of its 986 public methods kept their names — and grew it from a box of mechanisms into a library for the whole robot, with a state machine for the superstructure, autonomy that explains its decisions, and a robot that describes itself to Catalyst Console.',
      'X1, our swerve test drivebase, is where every new feature is driven first, and Numbers, our offseason robot, is built on it. Both run 2.0 builds from the alpha-6 line; 2.0.0-beta.2 is the build any team can install.',
      'That makes this the right time to say it plainly: Catalyst 1.x is being sunset. It will not receive any updates after this offseason is over — no fixes and no new features. 1.12.0 stays installable as it is, so nothing breaks for a robot that depends on it, but every new robot should start on 2.0, and that is where all of our work goes from here.',
      'Install it, read the docs and try the tools from the Catalyst page.',
    ],
  },
  {
    slug: 'catalyst-2-a-robot-that-explains-itself',
    date: '2026-10',
    title: 'Inside Catalyst 2.0: a robot that explains itself',
    tag: 'Software',
    author: 'Team 5805',
    excerpt:
      'Two ideas run through FRC Catalyst 2.0: the robot should refuse what it was never told it could do, and every decision it makes should come with a reason.',
    body: [
      'Catalyst started as a box of mechanisms — elevators, arms, flywheels and rollers, each configured through a builder instead of rewritten every season. Catalyst 2.0 keeps all of that, ten mechanism types in all, and grows it into a library for the whole robot.',
      'The first idea is the superstructure: a state machine for the entire robot. You declare the states — stow, intake, aim, shoot — and the transitions between them, once. Ask for a transition you never declared and it is refused, with the reason. And a state only counts as reached when the mechanisms actually get there: the hopper out, the hood on angle, the flywheel at speed. Not when a timer runs out.',
      'The second is autonomy that explains itself. Catalyst’s autonomy cores read the match, pick the next job and hand back a decision with its reason — line up, collect, score. They command nothing themselves. Every decision is advice the robot acts on, never a lock on the driver.',
      'Around those sit the rest of 2.0: Physics Core, which fuses wheel and IMU velocity with a confidence and scores slip and tipping while never driving anything itself; a solver for shooting on the move; first-class Systemcore support, with five CAN buses planned around their shared controllers; and a robot that declares its own spec sheet, so Catalyst Console can draw it to scale.',
      'The Catalyst page acts both ideas out on Numbers’ CAD — the robot collecting and scoring with its reasons beside it, and the state machine refusing a shot it was never allowed to take.',
    ],
  },
  {
    slug: 'catalyst-console-2',
    date: '2026-09',
    title: 'Catalyst Console 2.0: it reads, it never writes',
    tag: 'Software',
    author: 'Team 5805',
    excerpt:
      'The dashboard our drivers watch is built on three rules: it never controls the robot, nothing it does may impede driving, and it never invents a number.',
    body: [
      'Catalyst Console is the driver-station dashboard that watches a Catalyst robot run. It is a reading, not a control: telemetry comes in, and nothing goes back out.',
      'Three rules shape everything in it. It never controls the robot. Nothing it does may impede driving. And it never invents a number — if the robot did not say it, Console does not show it.',
      'Before a match, Park shows the robot in 3D from its own CAD, posed live from telemetry, with what matters called out. Once the robot enables, Drive takes over: the field, the REBUILT hub schedule worked out from the game manual and FMS, the swerve modules, Physics Core and the shot. Behind them sit live tuning, the CAN bus and readable Driver Station logs, and Systemcore and battery health at a glance.',
      'Console 2.0 runs on Windows and macOS. A robot running Catalyst 2.0 declares its own spec sheet — frame, bumpers, every motor and camera — and Console reads it, so the robot on screen is drawn to the robot’s own numbers.',
    ],
  },
  {
    slug: 'meet-x1',
    date: '2026-09',
    title: 'Meet X1, where Catalyst drives first',
    tag: 'Engineering',
    author: 'Team 5805',
    excerpt:
      'Before a Catalyst feature goes on a competition robot, it runs on X1: a 28 × 26 in swerve drivebase with no mechanisms, on purpose.',
    body: [
      'Catalyst X1 is our test drivebase — a robot, not a product. It is a 28 × 26 in swerve chassis on Falcon 500s and Phoenix 6, with a Systemcore controller and one Limelight 4 at the front.',
      'It is the machine FRC Catalyst 2.x is brought up on. Every feature the library offers a drivebase is wired in — swerve, pose estimation with vision, Physics Core, aiming on the move — and every one of them reports to Catalyst Console. Nothing that needs a mechanism is pretended: X1 has none, so it shows none.',
      'A session at the shop runs the same way every time. A preflight check prints pass, warn or fail for the link, the e-stop, the battery, CAN, the gyro, the camera and more, and nothing enables until the fails are fixed. A recorder turns every enabled stretch into a run file, and a report sets the day’s runs side by side, so a change is judged by numbers rather than by feel.',
      'That loop is why X1 exists. A feature that has been driven, recorded and compared on X1 is one we trust on Numbers.',
    ],
  },
  {
    slug: 'farewell-leviticus',
    date: '2026-09',
    title: 'Retiring Leviticus',
    tag: 'Robots',
    author: 'Team 5805',
    robot: 'leviticus',
    excerpt:
      'Book III carried us through a full REBUILT season — a finalist banner, a State Championship and a leadership award nod. This month we took it apart, so its parts can build what comes next.',
    body: [
      'Leviticus was our 2026 REBUILT robot, and the most ambitious machine we had built: a big dumper with a shooter three and a half balls wide, four Kraken X60s on the flywheels, and a slapdown intake feeding an extendable hopper. It was built to move a lot of FUEL at once, and it did.',
      'It opened the season at the Port Hueneme District as a finalist, the second pick of Alliance 3, playing all the way to the last match. At the Orange County District it made the playoffs again as the second pick of Alliance 3 and fought into the fifth round of the double-elimination bracket with a 3–2 playoff record. That same weekend Andrea was named a FIRST Leadership Award semi-finalist.',
      'Those district points took Leviticus to the FIRST California Southern State Championship, where it ranked 45th of 60 against the strongest teams in Southern California — the toughest field it ever saw, and the one that taught us the most about what our next robot needed to be.',
      'This September we disassembled Leviticus. Its motors, gearboxes, electronics and stock go back into the shop, where they will be reflowed into the robots we build next. A competition robot that sits on a shelf helps nobody; its parts in the hands of the next build do.',
      'Thank you, Leviticus. Book III is closed, and the season it gave us is written into every robot that follows.',
    ],
  },
  {
    slug: 'farewell-exodus',
    date: '2026-09',
    title: 'Retiring Exodus',
    tag: 'Robots',
    author: 'Team 5805',
    robot: 'exodus',
    excerpt:
      'Our 2025 offseason breakout won Beach Blitz and reached the SoCal Showdown final. Exodus has been disassembled, and its parts go back into circulation.',
    body: [
      'Exodus was Book II: the robot we built in the 2025 offseason to play REEFSCAPE again with everything Genesis had taught us. Where Genesis loaded coral from the side, Exodus loaded from the back — a back-loaded cycler with an elevator, built to climb deep.',
      'It became our offseason breakout. Exodus won Beach Blitz, presented by the Gene Haas Foundation, and played its way to the final at SoCal Showdown — two banners’ worth of proof that an offseason is for getting better, not for resting.',
      'This September we disassembled Exodus so its parts could be reflowed into new robots. Before it went, we kept the most complete record of it we could: its CAD now turns on our Robots page in full 3D, cleaned up for display.',
      'Thank you, Exodus. You showed us what a second attempt at the same game can look like.',
    ],
  },
  {
    slug: 'farewell-genesis',
    date: '2026-09',
    title: 'Retiring Genesis',
    tag: 'Robots',
    author: 'Team 5805',
    robot: 'genesis',
    excerpt:
      'The first of the Books, and a Regional Winner. Genesis has been decommissioned and disassembled — here is what it gave us.',
    body: [
      'Genesis was Book I, the robot that started our tradition of naming each machine for a Book of the Bible. It played the 2025 REEFSCAPE season as an elevator-based, side-loaded cycler that could climb deep.',
      'Genesis opened its season at the Orange County Regional, ranked 15th of 47. The next week, at the Ventura County Regional, it won — from the 49th seed, 5–0 through the playoffs. It was our second Regional Winner banner, after Orange County in 2018, and it set the bar for every robot that has come after it: Exodus took its lessons into the offseason, Leviticus into a new game, and Numbers into a new control system.',
      'This September we decommissioned Genesis and disassembled it. Its parts return to the shop to be reflowed into the robots that come next — which is exactly what a first robot should do.',
      'Genesis still lives on our Robots page, in full 3D from its CAD. Thank you, Genesis. Every Book since has been written on top of you.',
    ],
  },
  {
    slug: 'state-championship-2026',
    date: '2026-04',
    title: 'A gritty run at the State Championship',
    tag: 'Competition',
    author: 'Team 5805',
    excerpt:
      'Leviticus closed out 2026 at the FIRST California Southern State Championship — three events, two playoff runs, and a season that pushed us forward.',
    body: [
      'Qualifying for the FIRST California Southern State Championship capped a full district season for Leviticus, our REBUILT robot. We finished the qualification rounds ranked 45th of 60 of the best teams in Southern California — a tough field, and exactly the kind of competition that makes us better.',
      'Reaching States meant stacking a strong enough district season to earn the points. We did it the hard way: a finalist run at Port Hueneme and a deep playoff bracket at Orange County got us there.',
      'Every match at this level is a lesson. We came home with a longer punch-list, a faster pit crew, and a clearer picture of what Numbers — our offseason robot — needs to be.',
    ],
  },
  {
    slug: 'orange-county-district-2026',
    date: '2026-04',
    title: 'Orange County: playoffs and a Leadership Award nod',
    tag: 'Competition',
    author: 'Team 5805',
    excerpt:
      'We made the playoffs as the second pick of Alliance 3 — and Andrea was recognized as a FIRST Leadership Award semi-finalist.',
    body: [
      'At the Orange County District event we qualified for the playoffs as the second pick of Alliance 3 and battled into the fifth round of the double-elimination bracket before being eliminated with a 3–2 playoff record.',
      'Off the field, Andrea was named a semi-finalist for the FIRST Leadership Award — recognition for the kind of student leadership that holds a program like ours together.',
      'Districts reward consistency, and our drive team and scouters earned every point. On to the next one.',
    ],
  },
  {
    slug: 'port-hueneme-finalists-2026',
    date: '2026-03',
    title: 'Finalists to open the 2026 season',
    tag: 'Competition',
    author: 'Team 5805',
    excerpt:
      'Leviticus opened 2026 at the Port Hueneme District as finalists — the second pick of Alliance 3, all the way to the final match.',
    body: [
      'Our first event of the REBUILT season started strong: Leviticus was selected as the second pick of Alliance 3 and rode that alliance all the way to the finals, finishing with a 3–3 playoff record.',
      'A finalist banner in week one set the tone for the season and earned valuable district points toward the State Championship.',
    ],
  },
  {
    slug: 'frc-catalyst-open-source',
    date: '2026-03',
    title: 'FRC Catalyst is now open source',
    tag: 'Engineering',
    author: 'Team 5805',
    excerpt:
      'Our student-built Java library of pre-built mechanism building blocks is now public — free for any FRC team on Phoenix 6 and WPILib 2026.',
    body: [
      'We open-sourced FRC Catalyst, the Java library our programming subteam built to stop re-writing the same mechanism code every season. An elevator with gravity feedforward drops from about 150 lines of setup to about eight, and arms, shooters, intakes and climbers get the same builders, with Motion Magic, simulation and SysId wired in.',
      'It is part of how we try to give back to the community that taught us — in the spirit of the Open Alliance. Fork it, file an issue, or just borrow what you need.',
    ],
  },
  {
    slug: 'ventura-county-champions-2025',
    date: '2025-03',
    title: 'Ventura County Regional Champions',
    tag: 'Competition',
    author: 'Team 5805',
    excerpt:
      'Genesis brought home a Regional Winner banner at the 2025 Ventura County Regional — our second Regional win, after Orange County in 2018.',
    body: [
      'In the 2025 REEFSCAPE season, Genesis earned a Regional Winner banner at the Ventura County Regional — a milestone for the program and proof of how far the team had come since our rookie year in 2016.',
      'That win, plus a Beach Blitz championship and a SoCal Showdown finalist run in the offseason, made 2025 a season to remember.',
    ],
  },
]

export const postBySlug = (slug) => posts.find((p) => p.slug === slug)
