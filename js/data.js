// =========================================================================
// SALVAGE UNION CORE MANUAL DATA TABLES
// =========================================================================

const PILOT_TABLES = {
  callsigns: [
    "Sparkles", "Apex", "Boomer", "Doctor", "Flatline", "Oilslick", "Taxman", "Trigger", "Zipline",
    "Candyman", "Gremlin", "Pyro", "Whipsaw", "Spitfire", "Blackjack", "Vapour", "Urchin", "Viper",
    "Roach", "Casper", "Starbuck", "Twitch", "Bubbles", "Judge", "Momma Bear", "Kujo", "Wedge",
    "Curly", "Fang", "Driftwood", "Razor", "Coyote", "Warlock", "Scarecrow", "Ironsides",
    "Widowmaker", "Rattler", "Neutron", "Iceman"
  ],
  backgrounds: [
    "1 - Wastelander", "2 - Corpo Worker", "3 - Raider", "4 - Born Salvager", "5 - Colonial War Veteran",
    "6 - Corpo Exile", "7 - Freelancer", "8 - Trader", "9 - Survivor", "10 - Mercenary",
    "11 - Corpo Exec", "12 - Researcher", "13 - Miner", "14 - Cultist", "15 - VIP",
    "16 - Entertainer", "17 - Hermit", "18 - Criminal", "19 - Tech-Head", "20 - Prodigy"
  ],
  keepsakes: [
    "1 - Stuffed Toy", "2 - Pre-War Handheld Console", "3 - Dog Tags", "4 - Snowglobe", "5 - Bobblehead",
    "6 - Polaroid Picture", "7 - Walkman", "8 - Scruffed Book", "9 - Butterfly Earrings", "10 - Lucky Tooth",
    "11 - Leatherbound Journal", "12 - Branded Cup", "13 - Set of Novelty Dice", "14 - Silver Pendant",
    "15 - Heart-shaped Purse", "16 - Cloth Patch", "17 - 22-year-old Bottle of Whiskey", "18 - Harmonica",
    "19 - Pack of Smokes", "20 - Peach Lipstick"
  ],
  mottos: [
    "Live and let live.", "The early bird gets the worm.", "Knowledge is power, France is Bacon.",
    "From each according to their ability, to each according to their needs.",
    "Hope for the best and prepare for the worst.", "Success is the best revenge.",
    "An ounce of prevention is worth a pound of cure.", "Do your best!",
    "Everything is impossible until it is done.", "Those who have a why can bear any how.",
    "Mechs are not built in a day.", "No job too big.", "Failure is the mother of success.",
    "Be kind, for everyone you meet is fighting a hard battle.", "It is not a bug, it is a feature.",
    "Call me, or screw it up yourself.", "Salvagers know nothing is truly lost.", "Carpe diem.",
    "The grass is greener where you water it.", "Feel the fear and do it anyway."
  ],
  appearances: [
    "Stocky", "Alluring", "Intimidating", "Fancy", "Sloppy", "Lanky", "Slender", "Muscular",
    "Quirky", "Plump", "Tattooed", "Wiry", "Thick", "Graceful", "Squat", "Rosy", "Petite",
    "Colourful", "Cute", "Quaint"
  ],
  aiPersonalities: [
    "Megalomaniacal to a fault", "Asks far too many questions", "Views humans as lost puppies to protect",
    "Sees humans as dull witted meat to conquer", "Utterly paranoid about losing its sentience",
    "Anxiously questions its own mortality", "Dangerously pragmatic", "Changes its mind constantly",
    "Dangerously optimistic", "Easily angered", "Irreverent and quirky", "Annoyingly sarcastic",
    "Gloomy and miserable", "Blindly obedient", "Dangerously direct and honest",
    "Ruggedly individualistic", "Shrewd and conniving", "Surprisingly well rounded",
    "Loving and thoughtful", "Hopeful and idealistic"
  ]
};

const MECH_PATTERNS = [
  "Bullseye", "Moonbeam", "Reaper", "Manticore", "Big Daddy", "Hog", "Harlequin", "Blossom",
  "Giggle Bot", "Banana Split", "Reaver", "Warhammer", "Ironclad", "Disco Inferno",
  "Tickle Monster", "Hoopster", "Diva", "Ladybug", "Technicolour Dream Warrior", "Queen Bee"
];

const MECH_QUIRKS = [
  "Flashing RGB lights", "Fumes smoke", "Incredibly loud, grinding gears", "Makes a 'pew pew' sound when used",
  "Inexplicably always sticky", "Vestigial parts attached", "Rudimentary AI personality", "Drips coolant and oil",
  "Cockpit has far, far too many buttons", "Creaking and stiff joints", "Occasionally sparks electricity",
  "Secretly emits radio waves", "Vibrates frequently and intensely", "Exterior fluctuates in colour",
  "Small organic growths", "Smells like a wet dog", "Reactor emits a green glow", "Unusual cockpit location",
  "'Falcon Wing' door design", "Hydropneumatic suspension system for a smooth ride"
];

const PILOT_CLASSES = {
  core: [
    {
      name: "Engineer",
      hybrids: "Fabricator, Union Rep",
      lore: "The grease that keeps Mechs and Crawlers trundling across the wastelands. Masters of field repair, mechanical knowledge, and rapid fabrication.",
      trees: [
        { title: "Mech-Tech (Core)", abilities: [
          "1. Mass Field Maintenance (X AP, Long): Restore 4 SP per AP spent among Mechs/Vehicles in Close Range.",
          "2. If I cut this wire... (2 AP, Turn, Close): Damage a target System or Module on a Mech.",
          "3. Mass Field Repair (X AP, Long, Close): Repair 1 damaged Chassis/System/Module per AP spent."
        ]},
        { title: "Forging (Core)", abilities: [
          "1. Jury Rig (2 AP, Turn): Craft improvised Pilot Equipment (Unwieldy, breaks on 1–5).",
          "2. Mech-Gyver (3 AP, Short): Spend 1 Scrap to craft a System/Module in the field (Unwieldy).",
          "3. Auto-Turret (Equip): Construct an immobile A.I. turret (9 SP, 9 Sys Slots, scales with Crawler)."
        ]},
        { title: "Mechanical Knowledge (Core)", abilities: [
          "1. Engineering Expertise (1 AP): Ask Mediator 2 truthful questions about tech/Mechs (incl. full stats).",
          "2. Talk Shop (3 AP, Turn): Build rapport with workers/mechanics and request 3 favours.",
          "3. Mech Acquisition (2 AP, Long): Source a specific Chassis/System/Module for purchase."
        ]},
        { title: "Advanced & Legendary", abilities: [
          "Adv 1. Union Engineer (Passive / 1 AP): +4 SP on repair abilities; use Turn repair as Free Action.",
          "Adv 2. This one goes to 11... (3 AP, Short): Overcharge reactor—Push twice or Push for extra action.",
          "Adv 3. Mass Energy Recharge (4 AP, Long): Restore 10 EP distributed among Mechs in Close Range.",
          "Leg. Tip Top Shape (Passive): Union Crawler requires no Upkeep and does not deteriorate.",
          "Leg. The Full Works (3 AP, Long): Fully restore SP/EP, 0 Heat, and repair all Systems/Modules."
        ]}
      ]
    },
    {
      name: "Hacker",
      hybrids: "Cyborg, Fabricator",
      lore: "Electronic warfare specialists who delve into the cybersphere to hijack Mech infrastructure, tap corpo networks, and augment their own bodies.",
      trees: [
        { title: "Hacking (Core)", abilities: [
          "1. Hacking Kit (Equip): Store Mech Hacking abilities to use on foot with AP (and vice-versa with EP).",
          "2. Systems & Software Hacker (2 AP, Med): Roll d20 to destroy (20), damage (11–19), or disable (6–10) a System/Module.",
          "3. Denial of Service Attack (X AP, Med): Roll d20 to Shutdown 1 Mech/Vehicle per AP spent."
        ]},
        { title: "Electronics (Core)", abilities: [
          "1. Well actually... (1 AP, Turn): Roll d20 to ask up to 5 truthful questions about tech.",
          "2. Techno Babble (2 AP, Turn): Distract luddites for 10 min or gain a favour from a technophile.",
          "3. Holo Companion (Equip): Project an intelligent holographic A.I. companion within Medium Range."
        ]},
        { title: "Augmentation (Core)", abilities: [
          "1. Bionic Senses (Passive): Integrated Thermal, Zoom, or IR Night Vision Optics.",
          "2. Bionic Arms (Passive): +2 Max HP, Melee attack dealing X SP (Crawler Tech), heal Minor Injury w/ Scrap.",
          "3. Bionic Legs (Passive): +2 Max HP, move +1 Range band, heal Major Injury w/ Scrap."
        ]},
        { title: "Advanced & Legendary", abilities: [
          "Adv 1. Trojan Horse (4 AP, Med): Take full control of a target Mech for 10 minutes.",
          "Adv 2. Counter-Hacking (1 AP, Reaction): Block incoming hack and retaliate with a Hacking ability.",
          "Adv 3. Worm (X AP, Med): Virus hits 1 Mech per AP; damages Chassis (20) or Systems/Modules.",
          "Leg. Network Takeover (5 AP, Far): Control an entire settlement/Arco/Crawler network for 10 min.",
          "Leg. Spyware (5 AP, Far): Permanently spy on all comms, logs, and sensors of a settlement."
        ]}
      ]
    },
    {
      name: "Hauler",
      hybrids: "Smuggler, Union Rep",
      lore: "Hardy, can-do workhorses of the Union who haul impossible loads of scrap, broker tough deals, and inspire their crew.",
      trees: [
        { title: "Salvaging (Core)", abilities: [
          "1. Squeeze it in (1 AP, Close): Increase a Mech's Cargo Capacity by +4 for 12 hours.",
          "2. Expert Salvager (Passive / 1 AP): +1 Scrap on Area Salvage; bypass roll on Mech Salvage.",
          "3. Emergency Salvage Drop (3 AP, Short): Call down Chassis, parts, or up to 10 Scrap from Crawler."
        ]},
        { title: "Trading (Core)", abilities: [
          "1. Read a Person (1 AP, Turn): Learn NPC's intent, desire, feeling, flaw, or if they're lying.",
          "2. Let's Make a Deal (1 AP, Turn): Use leverage to force a deal through on a d20 roll.",
          "3. No Job Too Big (2 AP, Reaction): When reduced to 0 HP or 0 SP, immediately take a Turn Action."
        ]},
        { title: "Leadership (Core)", abilities: [
          "1. Folk Song (1 AP, Turn): Sing to set an NPC crowd's mood (Bright, Sombre, Proud, Fear, Comfort).",
          "2. Behemoth (2 AP, Med): Intimidate targets to flee or acquiesce to demands.",
          "3. Valiant Speech (3 AP, Short): Allies gain 1 re-roll, 19–20 Nailed It for 10 min, and heal 4 HP."
        ]},
        { title: "Advanced & Legendary", abilities: [
          "Adv 1. Beefcake (Passive): Mech +3+T SP & +6 Cargo; Pilot +2 HP & +4 Inventory.",
          "Adv 2. Mechapult Master (1 AP Free): Roll 3× on Mechapult table or fire twice per turn.",
          "Adv 3. Can't Stop, Won't Stop (3 AP, Med): Charge dealing DMG equal to filled Cargo/Inv slots + Prone.",
          "Leg. Master Salvager (2 AP, Short): Restore a Destroyed Chassis/System/Module to Damaged.",
          "Leg. Hauling All Day (Passive): Double the SP and Cargo Capacity of any Mech you pilot."
        ]}
      ]
    },
    {
      name: "Salvager",
      hybrids: "None (Jack of All Trades)",
      lore: "The versatile backbone of the Union. Salvagers draw from every walk of life, mixing and matching skills from all Core Classes.",
      trees: [
        { title: "Universal Core Access", abilities: [
          "Maximum 12 Pilot Abilities (instead of 10).",
          "May choose Abilities from ANY Core Ability Tree across Engineer, Hacker, Hauler, Scout, and Soldier.",
          "Must still follow 1 → 2 → 3 progression within each chosen Core Tree.",
          "Cannot advance into Advanced, Hybrid, or Legendary Trees."
        ]}
      ]
    },
    {
      name: "Scout",
      hybrids: "Ranger, Smuggler",
      lore: "Pathfinders, snipers, and infiltrators who know every rad-storm and hidden ruin in the wasteland.",
      trees: [
        { title: "Recon (Core)", abilities: [
          "1. Gather Intelligence (2 AP): Ask Mediator 2 truthful questions about an area.",
          "2. Tail (2 AP, Long): Follow a target unseen to Close Range and eavesdrop.",
          "3. Survey Drone (Equip): Remote Hover Drone (2 SP, 3 Sys Slots, scales with Crawler)."
        ]},
        { title: "Sleuth (Core)", abilities: [
          "1. Silver Tongue (1 AP, Turn): Appeal to an NPC's core motivation to convince them.",
          "2. Forked Tongue (1 AP, Turn): Lie (Denial, Omission, Fabrication, etc.) and be believed.",
          "3. Persona (2/4/6 AP, Long): Craft a convincing disguise (Wastelander / Officer / Corpo Exec)."
        ]},
        { title: "Sniper (Core)", abilities: [
          "1. You Shot First (2 AP, Free): Automatically act first in Initiative.",
          "2. Spotter (2 AP, Free, Med): An Ally makes a ranged attack as a Reaction.",
          "3. Custom Sniper Rifle (Equip): 2 SP (+1/Tech), Long Range, +1 mod per Tech Level."
        ]},
        { title: "Advanced & Legendary", abilities: [
          "Adv 1. Flashback (3 AP, Reaction): Retroactively declare a countermeasure you prepared.",
          "Adv 2. Camo Suit (3 AP, Turn): Turn invisible to sight and sensors for 1 hour.",
          "Adv 3. Wingsuit (Equip): Fly for 1 hour; attacks against you count as Long Range.",
          "Leg. Wasteland Celebrity (2 AP): Respected everywhere; coerce individuals or groups.",
          "Leg. Teleport Beacon (2 AP, Turn): Teleport yourself and up to 5 creatures to placed beacon."
        ]}
      ]
    },
    {
      name: "Soldier",
      hybrids: "Cyborg, Ranger",
      lore: "Veterans, wastelanders, and ex-corpo mercs who stand on the front lines to protect their Union Crawler.",
      trees: [
        { title: "Gladiatorial Combat (Core)", abilities: [
          "1. Charge (1 AP, Free, Med): Move to Close Range; Melee attack deals +Weapon Tech Level DMG.",
          "2. Overpower (2 AP, Close): Target cannot move and gains Vulnerable until spending a Turn Action.",
          "3. Duel (3 AP, Close): Compel single combat (Pilot or Mech) with no interference."
        ]},
        { title: "Survivalist (Core)", abilities: [
          "1. Wastelander Rapport (1 AP): Befriend a local, ask 2 questions, gain safe aid.",
          "2. Resourceful (1 AP, Short): Resist environmental hazards; forage herbs (2 HP), 1 Scrap, or shelter.",
          "3. Custom Missile Launcher (Equip): 3 SP (+1/Tech), Med, Explosive (1), +1 mod per Tech."
        ]},
        { title: "Tactical Warfare (Core)", abilities: [
          "1. Provoke (1 AP, Close): Force target to focus attacks on you for 10 minutes.",
          "2. Tactical Retreat (2 AP, Turn): Safely disengage you and allies to an adjacent Area.",
          "3. Counterattack (3 AP, Reaction): Attack an attacker before their attack resolves."
        ]},
        { title: "Advanced & Legendary", abilities: [
          "Adv 1. Critical Strike (Passive): Score 'Nailed It' on attack rolls of 19–20.",
          "Adv 2. Defy Death (3 AP, Reaction): +2 Max HP; drop to 1 HP/SP instead of 0.",
          "Adv 3. Whirlwind Strike (3 AP, Turn): Attack all enemies in weapon range simultaneously.",
          "Leg. Omega Strike (X AP, Turn): You and 1 Ally per AP make a coordinated free attack.",
          "Leg. Steel Pact (Passive): Bond a Weapon & Weapons System—unbreakable, roll 2d20 keep high, +Tech DMG."
        ]}
      ]
    }
  ],
  hybrid: [
    {
      name: "Cyborg",
      hybrids: "Requires Hacker or Soldier (6 Core + 3 linked)",
      lore: "Transcend the frailty of flesh through cybernetic endoskeletons, adrenal stims, and direct neural-module implants.",
      trees: [
        { title: "Cyborg Tree (Hybrid)", abilities: [
          "1. Glanded Stims (3 AP, Free): Roll d20 for 2–3 actions/turn or free Pushes (risk of overdose on 1).",
          "2. Modular Face Implant (Passive): Gain 1 Module Slot on your Pilot; pay AP instead of EP.",
          "3. Bionic Endoskeleton (Passive): Pilot HP becomes SP; Pilot Melee attacks deal SP damage."
        ]},
        { title: "Adjacent Core Trees", abilities: [
          "Full access to Augmentation Tree (Hacker) & Gladiatorial Combat Tree (Soldier)."
        ]},
        { title: "Legendary Cyborg", abilities: [
          "Meld Form (Passive): Symbiotic Meld—5 SP Tendril attack, replicate Pilot Gear, Split on 0 SP.",
          "Ascension (Passive): Upload consciousness to Crawler A.I.; remote-pilot Mech & project hologram."
        ]}
      ]
    },
    {
      name: "Fabricator",
      hybrids: "Requires Engineer or Hacker (6 Core + 3 linked)",
      lore: "Master tinkerers who treat technology as an extension of themselves—crafting Chassis in the field and miniaturising heavy Systems.",
      trees: [
        { title: "Fabricator Tree (Hybrid)", abilities: [
          "1. Field Fabrication (1–2 AP): Craft Systems/Modules (Short) or full Chassis (Long) in the field.",
          "2. Miniaturised EMP (4 AP, Close): Shutdown all Mechs, electronics, and Meld in Close Range for 10 min.",
          "3. Chassis Modder (Downtime): Add a 2nd Chassis Ability from any craftable Mech to your Mech."
        ]},
        { title: "Adjacent Core Trees", abilities: [
          "Full access to Forging Tree (Engineer) & Electronics Tree (Hacker)."
        ]},
        { title: "Legendary Fabricator", abilities: [
          "System Miniaturisation (Downtime): Halve a System's slots & wield it as Pilot Equipment (3 Inv Slots).",
          "Droned Mech Conversion (Downtime): Convert your Mech to remote-control up to Far Range (or Area w/ Radomes)."
        ]}
      ]
    },
    {
      name: "Ranger",
      hybrids: "Requires Scout or Soldier (6 Core + 3 linked)",
      lore: "One with the wastes—accompanied by a loyal Mecha Companion, picking off targets at extreme range and infiltrating corpo compounds.",
      trees: [
        { title: "Ranger Tree (Hybrid)", abilities: [
          "1. Mecha Companion (Equip): Robot familiar (12 SP, 12 Sys Slots, 2 Mod Slots, T3 min, scales w/ Crawler).",
          "2. Snipe (3 AP, Free): Next ranged attack deals 2× DMG and increases Range Band by +1.",
          "3. Infiltration (3 AP, Long): Sneak unseen into any settlement/Arco and perform up to 3 acts of sabotage."
        ]},
        { title: "Adjacent Core Trees", abilities: [
          "Full access to Sniper Tree (Scout) & Survivalist Tree (Soldier)."
        ]},
        { title: "Legendary Ranger", abilities: [
          "Mecha Packmaster (Equip): Construct and control a second Mecha Companion simultaneously.",
          "One with the Wastelands (Passive): Never lost/ambushed, ignore Difficult Terrain, fast travel, rally locals."
        ]}
      ]
    },
    {
      name: "Smuggler",
      hybrids: "Requires Hauler or Scout (6 Core + 3 linked)",
      lore: "Masters of contraband, black-market tech, hidden stashes, and deals that always bend in their favour.",
      trees: [
        { title: "Smuggler Tree (Hybrid)", abilities: [
          "1. Black Market (Passive): Permanent Black Market access (Napalm Launcher, Rad Wave, Blinding Laser, etc.).",
          "2. Pray I don't alter the deal further... (2 AP, Turn): Retroactively alter one term of an agreed deal.",
          "3. Hidden Stash (3 AP, Reaction): Declare you smuggled an owned Chassis, part, or 6 Scrap into the area."
        ]},
        { title: "Adjacent Core Trees", abilities: [
          "Full access to Sleuth Tree (Scout) & Salvaging Tree (Hauler)."
        ]},
        { title: "Legendary Smuggler", abilities: [
          "Knife Missile (3 AP, Far): Remote assassination drone that penetrates cover to kill a target.",
          "Stealth Field Generator (4 AP, Close): Turn yourself and up to 5 Mechs/Creatures invisible indefinitely."
        ]}
      ]
    },
    {
      name: "Union Rep",
      hybrids: "Requires Engineer or Hauler (6 Core + 3 linked)",
      lore: "Diplomatic envoys and inspiring leaders who represent the Union Crawler across arcos, settlements, and rival crews.",
      trees: [
        { title: "Union Rep Tree (Hybrid)", abilities: [
          "1. Union Representative (Passive): Diplomatic access & safe passage in settlements/arcos; ask 1 truth/location.",
          "2. Union Call (Downtime): Hire other Pilots to complete wasteland missions for a Scrap reward.",
          "3. Recruit (4 AP, Turn): Command a non-hostile NPC; recruit them permanently to your Crawler crew."
        ]},
        { title: "Adjacent Core Trees", abilities: [
          "Full access to Leadership Tree (Hauler) & Mechanical Knowledge Tree (Engineer)."
        ]},
        { title: "Legendary Union Rep", abilities: [
          "VIP Beacon (Turn, Uses 1): Summon heavily armed Corpo Lance, Salvage Crew, or Wasteland Mob within 1 hr.",
          "Inspirational Union Leader (Turn, Uses 1): Restore all Allies' HP/AP, heal Minor Injuries, 10 min free re-rolls."
        ]}
      ]
    }
  ]
};

const PILOT_EQUIPMENT = [
  // T1
  { name: "First Aid Kit", tech: 1, traits: "Turn // Close // Uses (3)", desc: "Target creature regains 3 HP (revives from 0 HP)." },
  { name: "Handheld Riveting Gun", tech: 1, traits: "2–4 AP // Close", desc: "Patch 2 SP (Turn), Repair T1 System/Module (Short), Repair T1 Chassis (Long)." },
  { name: "Heavy Duty Torch", tech: 1, traits: "Free // Close", desc: "Lights up Close Range in dark or foggy conditions." },
  { name: "High Tensile Wire", tech: 1, traits: "Turn // Close // Rigging", desc: "Durable wire for climbing or dragging heavy objects." },
  { name: "Improvised Explosive Device", tech: 1, traits: "Close // 3 SP // Explosive (1) // Uses (2)", desc: "Thrown explosive or proximity mine." },
  { name: "Improvised Firearm", tech: 1, traits: "Close // 3 HP // Ballistic // Unwieldy", desc: "Pipe guns, zip guns, and scrap boomsticks." },
  { name: "Improvised Melee Weapon", tech: 1, traits: "Close // 2 HP // Melee // Silent", desc: "Wrenches, hammers, and sharpened metal posts." },
  { name: "Portable Comms Unit", tech: 1, traits: "Free // Medium // Communicator", desc: "Handheld radio for communicating with other Comms." },
  { name: "Salvaging Tools", tech: 1, traits: "Salvaging", desc: "Jacks, hammers, and grinders allowing a Pilot to salvage on foot." },
  // T2
  { name: "Disposable Camera", tech: 2, traits: "Turn // Far // Uses (30)", desc: "Takes 30 photos; can be developed during Downtime as a Keepsake." },
  { name: "Flare Gun", tech: 2, traits: "Turn // Far // Uses (3)", desc: "Visible from Far Range; illuminates Close Range for 1 hour." },
  { name: "Holofoil Tent", tech: 2, traits: "Short (Setup)", desc: "Fits 5 people. Immune to dangerous weather; ½ DMG from severe hazards." },
  { name: "Reinforced Polycarbonate Shield", tech: 2, traits: "Reaction // Heavy // Shield", desc: "Destroy shield to take ½ DMG and ignore effects of an attack." },
  { name: "Pistol", tech: 2, traits: "Close // 3 HP // Ballistic", desc: "Standard issue revolver or semi-automatic pistol." },
  { name: "Portable Arc Welder", tech: 2, traits: "2–4 AP // Close", desc: "Patch 3 SP (Turn), Repair T1–2 System/Module (Short) or Chassis (Long)." },
  { name: "Red Laser Pistol", tech: 2, traits: "Close // 3 HP // Energy", desc: "Standard issue handheld laser blaster." },
  { name: "Rigging Jack", tech: 2, traits: "Rigging", desc: "Hydraulic jack that can carry 1 Scrap." },
  // T3
  { name: "Green Laser Rifle", tech: 3, traits: "Medium // 5 HP // Energy", desc: "Standard issue shoulder-mounted energy rifle." },
  { name: "Grenade", tech: 3, traits: "Medium // 4 SP // Explosive (1) // Uses (3)", desc: "Handheld explosive dealing high area damage." },
  { name: "Hazard Protection Suit", tech: 3, traits: "Armour // Heavy", desc: "Immune to dangerous environmental hazards; ½ DMG from severe hazards." },
  { name: "Healing Bio-Foam", tech: 3, traits: "Close // Uses (3)", desc: "Healing Spray: +5 HP (Turn). Suturing Spray: Heal Minor Injury (Short)." },
  { name: "Handheld Epoxy Canister", tech: 3, traits: "2–4 AP // Close", desc: "Patch 4 SP (Turn), Repair T1–3 System/Module (Short) or Chassis (Long)." },
  { name: "Hover Sled", tech: 3, traits: "Heavy // Hover", desc: "Floating cargo sled with Cargo Capacity 4 and 3 SP." },
  { name: "Melee Armament", tech: 3, traits: "Close // 4 HP // Melee // Silent", desc: "High-quality survival knives, katanas, or claymores." },
  { name: "Portable Flamethrower", tech: 3, traits: "Close // 2 HP // Anti-Organic // Burn (2) // Overheat // Heavy", desc: "Fires superheated liquid flame." },
  { name: "Reactive Armour", tech: 3, traits: "Armour // Heavy", desc: "Reduce all damage taken by Pilot by 1 (min 1)." },
  { name: "Rifle", tech: 3, traits: "Medium // 5 HP // Ballistic", desc: "Standard issue assault or bolt-action rifle." },
  { name: "Shotgun", tech: 3, traits: "Close // 4 HP // Ballistic", desc: "On hit, 1 other target in Close Range takes 2 HP splash." },
  { name: "Tranquiliser Rifle", tech: 3, traits: "Medium // Silent // Uses (3)", desc: "Hit creature falls unconscious for 10 min (not Bio-Titans/Meld)." },
  // T4
  { name: "Advanced Epoxy Applicator", tech: 4, traits: "2–4 AP // Close", desc: "Patch 5 SP (Turn), Repair T1–4 System/Module (Short) or Chassis (Long)." },
  { name: "Electro Grappling Hook", tech: 4, traits: "Medium // Climbing", desc: "Gravitonic beam to attach to surfaces and swing/pull." },
  { name: "Night Vision Goggles", tech: 4, traits: "1 AP Free // Long", desc: "See in darkness up to Long Range for 1 hour." },
  { name: "Portable Multi-Phase Shield", tech: 4, traits: "2 AP Reaction // Shield", desc: "Roll d20 to block (20), halve (11–19), or absorb & break (6–10)." },
  { name: "Remote Mine", tech: 4, traits: "Close // Explosive (4) // Uses (2)", desc: "Plant (Turn), detonate from Medium Range for 4 SP." },
  { name: "Rocket Launcher", tech: 4, traits: "Long // 5 SP // Explosive (1) // Heavy // Missile // Uses (3)", desc: "Unguided explosive warheads." },
  { name: "Sniper Rifle", tech: 4, traits: "Long // 6 HP // Ballistic", desc: "Scoped long-range precision rifle." },
  // T5
  { name: "Beta Fission Gun", tech: 5, traits: "Medium // 7 SP // Energy // Burn (2) // Explosive (2) // Heavy // Uses (3)", desc: "Supercharged fission blast engulfing an area in green flame." },
  { name: "Monomolecular Sword", tech: 5, traits: "Close // 4 SP // Deadly // Melee // Silent", desc: "Single-molecule edge; kills/destroys on a 20." },
  { name: "Miniaturised Repair Arm", tech: 5, traits: "2–4 AP // Close", desc: "Patch 6 SP (Turn), Repair T1–5 System/Module (Short) or Chassis (Long)." },
  { name: "Polycarbonate Carapace Armour", tech: 5, traits: "Armour // Heavy", desc: "Reduce all damage taken by Pilot by 2 (min 1)." },
  // T6
  { name: "Anti-Gravity Belt", tech: 6, traits: "Hover", desc: "Pilot levitates over obstacles and terrain with the Hover Trait." },
  { name: "Executive Corpo Suit", tech: 6, traits: "Armour // Flashy", desc: "Pristine suit allowing you to pass as a high-ranking corpo exec." },
  { name: "Nanite Repair Injector", tech: 6, traits: "2–4 AP // Close", desc: "Patch 8 SP (Turn), Repair ANY Tech System/Module or Chassis." },
  { name: "Orbital Lance Controller", tech: 6, traits: "Turn // Far // Energy // Uses (3)", desc: "Calls down orbital laser strike; destroys/kills chosen target (pinpoint or wide)." }
];

const MECH_CHASSIS = [
  // T1
  { name: "Mule", tech: 1, sp: 12, ep: 4, heat: 6, sys: 16, mod: 2, cargo: 16, sv: 7, ability: "Integrated Cargo Bay: Increases Cargo Capacity by +10 (to 16).", lore: "Open-source Opus Institute workhorse ubiquitous across the wastes for hauling salvage." },
  { name: "Mazona", tech: 1, sp: 5, ep: 10, heat: 6, sys: 7, mod: 3, cargo: 6, sv: 4, ability: "Hover Drone: Integrated Hover Locomotion System; hovers over obstacles and terrain.", lore: "DronTek piloted delivery drone; fragile, cheap, and agile over rough terrain." },
  { name: "Scrapper", tech: 1, sp: 9, ep: 9, heat: 8, sys: 12, mod: 2, cargo: 6, sv: 6, ability: "Hazard Protected Chassis: Immune to hazardous environmental effects; free Push vs severe hazards.", lore: "Hodgson & Vasquez waste-disposal Mech built to survive toxic trash mountains." },
  { name: "Spectrum", tech: 1, sp: 17, ep: 11, heat: 3, sys: 7, mod: 4, cargo: 6, sv: 10, ability: "Data Scanner (2 EP, Short, Close): Ask 2 truthful questions about an object; scan Intact parts to learn Blueprints.", lore: "AMS mobile data centre designed to protect colony cores in inhospitable environments." },
  { name: "Thresher", tech: 1, sp: 15, ep: 6, heat: 10, sys: 9, mod: 2, cargo: 6, sv: 9, ability: "Heavily Armoured Chassis: 'Nailed It' (20) attacks against Thresher count as normal hits (11–19).", lore: "Ancient H&V agricultural Mech wrapped in clunky, dependable Great War armour." },
  // T2
  { name: "Forge", tech: 2, sp: 16, ep: 13, heat: 10, sys: 15, mod: 4, cargo: 6, sv: 10, ability: "Integrated Epoxy Printer (3 EP, Short): 3D-print Armour Plating, Melee Weapon, Mech Traps, or Custom Item.", lore: "Osiris Construction rapid-fabrication Mech used in field engineering and arco sieges." },
  { name: "Gopher", tech: 2, sp: 14, ep: 10, heat: 8, sys: 12, mod: 3, cargo: 12, sv: 4, ability: "Integrated Expanded Transport Hold: Increases Cargo Capacity by +6 (to 12).", lore: "Opus Institute battlefield supply shuttle; cheap, efficient, and beloved by salvagers." },
  { name: "Hussar", tech: 2, sp: 12, ep: 10, heat: 12, sys: 12, mod: 3, cargo: 6, sv: 6, ability: "Fast: Move +1 Range Band as a Free Action; moves 2× speed on Campaign, Region, and Area Maps.", lore: "Contour Aerospace light-combat Mech built for rapid mobilisation and hit-and-run." },
  { name: "Jackhammer", tech: 2, sp: 18, ep: 7, heat: 13, sys: 15, mod: 3, cargo: 6, sv: 6, ability: "Reinforced Chassis: Rolls on an improved Critical Damage Table where the Pilot always survives.", lore: "Thatcher Steel uranium-mining Mech built to survive catastrophic tunnel collapses." },
  { name: "Kraken", tech: 2, sp: 24, ep: 10, heat: 14, sys: 18, mod: 3, cargo: 6, sv: 14, ability: "Integrated Amphibious Locomotion: Operates indefinitely underwater and on land; airtight & watertight.", lore: "Aegean Dynamics hybrid land/sea Mech used to repair deep-ocean fibre pipelines." },
  { name: "Magpie", tech: 2, sp: 15, ep: 12, heat: 10, sys: 15, mod: 3, cargo: 6, sv: 5, ability: "Hot Swap Universal Mounts: Pilot mounts Systems as Short Action; Mech mounts Systems as Turn Action.", lore: "Thatcher Steel/Stefanus modular worker Mech prized by salvagers for field hot-swapping." },
  { name: "Mirrorball", tech: 2, sp: 16, ep: 14, heat: 8, sys: 12, mod: 3, cargo: 6, sv: 8, ability: "Integrated Advanced Shield Dome (X EP, Turn): Projects a Shield Dome with 3×EP SP protecting Close Range.", lore: "Aeon mobile shield Mech that protected early salvagers during the Great Exodus." },
  // T3
  { name: "Atlas", tech: 3, sp: 30, ep: 10, heat: 14, sys: 21, mod: 2, cargo: 30, sv: 12, ability: "Integrated Colossal Cargo Bay: Increases Cargo Capacity by +24 (to 30).", lore: "Evantis Heavy Industries resupply titan, jokingly nicknamed the 'Evantis Scout'." },
  { name: "Brawler", tech: 3, sp: 25, ep: 10, heat: 14, sys: 16, mod: 3, cargo: 6, sv: 5, ability: "Close Range Protocols: Deals +2 SP damage on attacks against targets in Close Range.", lore: "Open-source combat Mech favoured by corpo mercs and pit fighters." },
  { name: "Little Sestra", tech: 3, sp: 15, ep: 8, heat: 10, sys: 9, mod: 3, cargo: 6, sv: 7, ability: "Sestra Drone Controller: Controls a T3 Hover Sestra Drone (7 SP, 7 Sys, 2 Mod) up to Far Range.", lore: "DronTek reconnaissance Mech whose hardened controller defies wasteland rad-storms." },
  { name: "Mantis", tech: 3, sp: 15, ep: 17, heat: 7, sys: 9, mod: 6, cargo: 6, sv: 7, ability: "Integrated Frog Prince Module (2 EP, Med, Hacking): Hijack cameras, doors, lights, turrets, or drones.", lore: "Stefanus/Sakura lightweight Black Ops hacking Mech with massive Module capacity." },
  { name: "Photon", tech: 3, sp: 20, ep: 10, heat: 12, sys: 15, mod: 4, cargo: 6, sv: 8, ability: "Solar Reactor (Long Action): Fully restore EP in sunlight (1/24 hours).", lore: "Flashy, over-designed clean-energy Mech commissioned by Stefanus from Noel Sküm." },
  { name: "Solo", tech: 3, sp: 16, ep: 13, heat: 10, sys: 12, mod: 4, cargo: 6, sv: 4, ability: "Polycarbonate Stealth Chassis: Invisible to Targeter, Optics, Scanner, and radar; requires direct sight.", lore: "Sakura wetwork Mech prized by smugglers for slipping past corporate checkpoints." },
  { name: "Terra", tech: 3, sp: 23, ep: 12, heat: 13, sys: 18, mod: 3, cargo: 6, sv: 9, ability: "Terraforming Bubble (2 EP, Turn): Projects Earth-like breathable bubble (Med Range, 1 hr) immune to all hazards.", lore: "Kombu Technology colony-formation Mech ideal for salvaging lethal hot zones." },
  // T4
  { name: "Aegis", tech: 4, sp: 24, ep: 16, heat: 14, sys: 18, mod: 5, cargo: 6, sv: 8, ability: "Integrated Advanced Shield Projector (X EP, Reaction, Med): Reduce incoming damage to target by 3×EP.", lore: "Aeon convoy-escort Mech powered by cloud-spire energy absorbers." },
  { name: "Colossus", tech: 4, sp: 36, ep: 12, heat: 16, sys: 24, mod: 4, cargo: 6, sv: 16, ability: "Eradication Protocols (20 = 4× DMG) & Heavily Armoured Chassis (enemy 20s = normal hit).", lore: "Main battle Mech of Evantis Heavy Industries—big, dumb, and terrifyingly effective." },
  { name: "Consul", tech: 4, sp: 15, ep: 16, heat: 12, sys: 12, mod: 5, cargo: 6, sv: 3, ability: "Flashy & Morph Sphere (2 EP, Turn): Transform into a Fast, People-sized sphere (3 Cargo Slots).", lore: "Pristine diplomatic envoy Mech used by Corporate Council executives." },
  { name: "Drop Bear", tech: 4, sp: 26, ep: 14, heat: 14, sys: 16, mod: 4, cargo: 6, sv: 7, ability: "Integrated Advanced VTU: Jump over obstacles/terrain and move an additional Range Band.", lore: "Contour Aerospace aerial-dominance Mech whose buzzing thrusters herald ambushes." },
  { name: "Vorpal", tech: 4, sp: 18, ep: 12, heat: 15, sys: 15, mod: 4, cargo: 6, sv: 4, ability: "Heat Efficient Reactor: Reduce every separate source of Heat gained to 1.", lore: "Thatcher Steel deep-mining Mech built to wield heat-heavy mining lasers." },
  // T5
  { name: "Carrier", tech: 5, sp: 35, ep: 16, heat: 12, sys: 21, mod: 5, cargo: 6, sv: 9, ability: "Integrated Mech Bay: Houses up to 5 T4-or-lower Mechs; functions as a full T4 Mech Bay.", lore: "Contour Aerospace mobile support carrier—effectively a mini-Crawler in the field." },
  { name: "Eidolon", tech: 5, sp: 21, ep: 15, heat: 12, sys: 15, mod: 7, cargo: 6, sv: 5, ability: "Polycarbonate Stealth Chassis & Stealth Projector (4 EP, Turn): Completely invisible for 1 hour.", lore: "Pinnacle of Sakura stealth tech; rumoured responsible for the Cothon blackout." },
  { name: "Neura-Phage", tech: 5, sp: 29, ep: 11, heat: 13, sys: 18, mod: 6, cargo: 6, sv: 9, ability: "Cybernetic Neuralink: Interchange Pilot AP and Mech EP; built-in Neuralink Comms. Requires T5 Bay to exit safely.", lore: "Ascension PLC neural-wired Mech merging Pilot and machine into one entity." },
  // T6
  { name: "Iron Wyrm", tech: 6, sp: 46, ep: 15, heat: 19, sys: 24, mod: 5, cargo: 6, sv: 17, ability: "Burrower (2 EP, Turn): Burrow underground leaving Mech-sized tunnels; untargetable while burrowed.", lore: "Mammoth subterranean tunnelling Mech built by Sakura, Herrsch, and Thatcher Steel." },
  { name: "Leviathan", tech: 6, sp: 76, ep: 14, heat: 18, sys: 36, mod: 6, cargo: 6, sv: 20, ability: "Juggernaut (fire 2 Weapons/Turn), Eradication Protocols (20 = 4× DMG), Heavily Armoured Chassis.", lore: "Evantis Super Heavy titan powered by a 1,000-tonne terraforming reactor." },
  { name: "Shaitan", tech: 6, sp: 21, ep: 20, heat: 14, sys: 15, mod: 10, cargo: 6, sv: 6, ability: "Integrated VTU, Flashy, Fast (2× speed + free move), Polycarbonate Stealth Chassis.", lore: "Over-designed executive speedster packing gold-plated gyroscopes and 10 Module Slots." }
];

const MECH_SYSTEMS = [
  // T1
  { name: ".50 Cal Machine Gun", tech: 1, slots: 2, sv: 2, range: "Close", dmg: "2 SP", traits: "Ballistic, Jamming, Pinning", desc: "Reliable high-calibre ballistic mainstay." },
  { name: "Armour Plating", tech: 1, slots: 2, sv: 1, range: "—", dmg: "—", traits: "Passive", desc: "Negates the first hit & effects taken; then destroyed." },
  { name: "Cargo Pod", tech: 1, slots: 1, sv: 1, range: "—", dmg: "—", traits: "Passive", desc: "Increases Mech Cargo Capacity by +1.", cargoBonus: 1 },
  { name: "Chainsaw Arm", tech: 1, slots: 3, sv: 3, range: "Close", dmg: "2 SP", traits: "Melee, Salvaging", desc: "Lumberjack saw arm for melee combat and salvaging." },
  { name: "Escape Hatch", tech: 1, slots: 1, sv: 1, range: "—", dmg: "—", traits: "Reaction, Escape, Recommended", desc: "Roll d20 to blow hatch and escape destroyed Mech." },
  { name: "Floodlights", tech: 1, slots: 1, sv: 1, range: "Medium", dmg: "—", traits: "Free Action", desc: "Illuminates dark or foggy areas up to Medium Range." },
  { name: "FM-3 Flamethrower", tech: 1, slots: 3, sv: 3, range: "Close", dmg: "1 SP", traits: "Anti-Organic, Burn (1), Overheat", desc: "Superheated flame that overheats enemy Mechs and cooks flesh." },
  { name: "High Pressure Hose", tech: 1, slots: 2, sv: 2, range: "Close", dmg: "—", traits: "Turn, Pinning, Uses (5)", desc: "Douse fires or reduce a target Mech's Heat by 1." },
  { name: "Hydraulic Crusher", tech: 1, slots: 4, sv: 4, range: "Close", dmg: "3 SP", traits: "Melee, Rigging, Salvaging, Unwieldy", desc: "+1 additional Scrap when Area Salvaging." },
  { name: "Locomotion System", tech: 1, slots: 2, sv: 2, range: "—", dmg: "—", traits: "Passive, Recommended", desc: "Allows Mech to move normally. Without it, Mech is Immobile." },
  { name: "Loudspeakers", tech: 1, slots: 1, sv: 1, range: "Medium", dmg: "—", traits: "Free Action", desc: "External speakers to talk outside Mech or blast cassette beats." },
  { name: "Mechapult", tech: 1, slots: 5, sv: 3, range: "Long", dmg: "d20 Table", traits: "Turn Action", desc: "Load 1 Scrap to launch; roll on chaotic d20 Mechapult Table." },
  { name: "Mini Mortar", tech: 1, slots: 5, sv: 5, range: "Medium", dmg: "5 SP", traits: "Explosive (1), Uses (5)", desc: "Lobs explosive shrapnel rounds." },
  { name: "Mining Rig", tech: 1, slots: 5, sv: 5, range: "Close", dmg: "4 SP", traits: "Melee, Salvaging, Unwieldy", desc: "Industrial excavator for drilling rock and salvaging." },
  { name: "Red Laser", tech: 1, slots: 3, sv: 3, range: "Close", dmg: "3 SP", traits: "Energy, Hot (1)", desc: "Ubiquitous Opus Institute focussed heat beam." },
  { name: "Rigging Arm", tech: 1, slots: 2, sv: 2, range: "Close", dmg: "—", traits: "Rigging", desc: "Allows Mech to pick up, load, and manipulate external objects." },
  { name: "Riveting Gun", tech: 1, slots: 3, sv: 4, range: "Close", dmg: "—", traits: "2–4 EP", desc: "Patch 4 SP (Turn), Repair T1 System/Module (Short) or Chassis (Long)." },
  { name: "Sand Blaster", tech: 1, slots: 3, sv: 2, range: "Close", dmg: "1 SP", traits: "Turn Action", desc: "Target hit cannot use Targeter Systems/Modules for 1 turn." },
  { name: "Transport Hold", tech: 1, slots: 2, sv: 2, range: "—", dmg: "—", traits: "Passive", desc: "Increases Mech Cargo Capacity by +4.", cargoBonus: 4 },
  // T2
  { name: "30mm Autocannon", tech: 2, slots: 5, sv: 3, range: "Medium", dmg: "4 SP", traits: "Ballistic, Jamming", desc: "Automatic high-calibre Evantis slug thrower." },
  { name: "Armoured Shield", tech: 2, slots: 2, sv: 2, range: "Close", dmg: "—", traits: "Reaction, Shield, Wield", desc: "Roll d20 to block Melee attacks (20 = counterattack)." },
  { name: "Blue Mining Laser", tech: 2, slots: 7, sv: 5, range: "Long", dmg: "6 SP", traits: "Energy, Hot (3)", desc: "Heavy mining beam that tears through rock and Mechs." },
  { name: "Cargo Bay", tech: 2, slots: 4, sv: 2, range: "—", dmg: "—", traits: "Passive", desc: "Increases Mech Cargo Capacity by +10." },
  { name: "Chaff Launcher", tech: 2, slots: 1, sv: 1, range: "Close", dmg: "—", traits: "Reaction, Uses (2)", desc: "Negates an incoming Missile or Targeter attack." },
  { name: "Dozer Blades", tech: 2, slots: 3, sv: 2, range: "—", dmg: "—", traits: "Passive", desc: "Safely move through and clear Difficult Terrain." },
  { name: "Grappling Harpoon", tech: 2, slots: 3, sv: 2, range: "Medium", dmg: "1 SP", traits: "2 EP, Pinning", desc: "Pin a target within Med Range or Swing over terrain." },
  { name: "Green Laser", tech: 2, slots: 4, sv: 2, range: "Medium", dmg: "4 SP", traits: "Energy, Hot (2)", desc: "Standard military-grade superheated laser." },
  { name: "Heat Sink", tech: 2, slots: 2, sv: 1, range: "—", dmg: "—", traits: "Passive", desc: "Increases Max Heat Capacity by +1." },
  { name: "High Gain Antenna", tech: 2, slots: 1, sv: 1, range: "—", dmg: "—", traits: "Passive", desc: "+1 Range Band for Communicator, Hacking, and Scanner abilities." },
  { name: "Industrial Body Kit", tech: 2, slots: 3, sv: 3, range: "—", dmg: "—", traits: "Passive", desc: "Disguise Mech exterior as any T1–T2 Mech." },
  { name: "M2-X Mauler", tech: 2, slots: 3, sv: 2, range: "Close", dmg: "3 SP", traits: "Ballistic", desc: "Grapeshot; on hit, 1 other Close target takes 2 SP." },
  { name: "Module Switch", tech: 2, slots: 4, sv: 1, range: "—", dmg: "—", traits: "Passive", desc: "Increases Mech Module Capacity by +1." },
  { name: "Nanofibre Net Launcher", tech: 2, slots: 3, sv: 2, range: "Close", dmg: "—", traits: "2 EP Turn", desc: "Target cannot move and gains Vulnerable until escaping." },
  { name: "Personnel Transport Pod", tech: 2, slots: 3, sv: 2, range: "—", dmg: "—", traits: "Passive, Personnel Cap (12)", desc: "Safely carries 12 People or 2 Squads." },
  { name: "Refractive Shield Projector", tech: 2, slots: 2, sv: 2, range: "Close", dmg: "—", traits: "2 EP Reaction, Shield", desc: "Roll d20 to block/reflect Energy weapons." },
  { name: "Shotgun Pit", tech: 2, slots: 2, sv: 2, range: "—", dmg: "—", traits: "Passive", desc: "Side cockpit allowing a 2nd Pilot to fire Pilot gear." },
  { name: "Smoke Machine", tech: 2, slots: 2, sv: 2, range: "—", dmg: "—", traits: "2 EP Turn", desc: "Obscures Mech from Targeter abilities for 10 min." },
  { name: "Torpedo Tubes", tech: 2, slots: 6, sv: 5, range: "Close / Long", dmg: "6 SP", traits: "Hot (1), Explosive (2), Missile, Uses (6)", desc: "Long Range underwater, Close Range on land." },
  { name: "Tracking Node", tech: 2, slots: 2, sv: 2, range: "Long", dmg: "—", traits: "2 EP Turn, Targeter", desc: "Track target's exact location within Far Range for 24 hrs." },
  { name: "Welding Laser", tech: 2, slots: 3, sv: 3, range: "Close", dmg: "—", traits: "2–4 EP", desc: "Patch 5 SP (Turn), Repair T1–2 System/Module or Chassis." },
  // T3
  { name: "120mm Cannon", tech: 3, slots: 7, sv: 4, range: "Long", dmg: "6 SP", traits: "Ballistic, Explosive (1)", desc: "Heavy explosive ballistic artillery." },
  { name: "AFF Coolant Foam", tech: 3, slots: 2, sv: 2, range: "Close", dmg: "—", traits: "1 EP Turn, Uses (5)", desc: "Reduces target Mech's Heat to 0." },
  { name: "Articulated Rigging Arm", tech: 3, slots: 3, sv: 3, range: "Close", dmg: "—", traits: "Rigging, Salvaging", desc: "2+ arms grant the Climbing Trait." },
  { name: "Capacitance Bank", tech: 3, slots: 4, sv: 2, range: "—", dmg: "—", traits: "Passive", desc: "Increases Max EP by +2." },
  { name: "Composite Armour", tech: 3, slots: 3, sv: 1, range: "—", dmg: "—", traits: "Passive", desc: "Increases Max SP by +5." },
  { name: "Ejection System", tech: 3, slots: 2, sv: 2, range: "—", dmg: "—", traits: "Reaction, Escape", desc: "Parachute ejection landing up to Long/Far Range." },
  { name: "EM Shield Projector", tech: 3, slots: 2, sv: 2, range: "Close", dmg: "—", traits: "2 EP Reaction, Shield", desc: "Roll d20 to block/reflect Ballistic weapons." },
  { name: "Fabrication Arm", tech: 3, slots: 3, sv: 3, range: "Close", dmg: "—", traits: "2–4 EP", desc: "Patch 6 SP (Turn), Repair T1–3 System/Module or Chassis." },
  { name: "Heavy Duty Mining Rig", tech: 3, slots: 7, sv: 4, range: "Close", dmg: "6 SP", traits: "Deadly, Melee, Salvaging, Unwieldy", desc: "Massive Evantis mining drill; destroys on 20." },
  { name: "Long Barrelled Green Laser", tech: 3, slots: 5, sv: 2, range: "Long", dmg: "4 SP", traits: "Energy, Hot (1)", desc: "Extended-range, cooler Green Laser." },
  { name: "Mech Melee Armament", tech: 3, slots: 2, sv: 2, range: "Close", dmg: "5 SP", traits: "Melee, Wield", desc: "Mech-scale sword, axe, spear, or club." },
  { name: "Missile Pod", tech: 3, slots: 7, sv: 5, range: "Long", dmg: "8 SP", traits: "Explosive (2), Hot (1), Missile, Uses (6)", desc: "Heavy unguided rocket salvo." },
  { name: "Prawn Sifter", tech: 3, slots: 5, sv: 3, range: "Close", dmg: "—", traits: "Rigging, Salvaging", desc: "Uses improved Area Salvage table (find Chassis/Systems/Modules)." },
  { name: "Radiation Sealing", tech: 3, slots: 3, sv: 3, range: "—", dmg: "—", traits: "Passive", desc: "Immune to rad/hazards; free Push vs severe; 1 hr submersion." },
  { name: "Rail Rifle", tech: 3, slots: 7, sv: 4, range: "Far", dmg: "5 SP", traits: "Ballistic, Hot (1)", desc: "Sakura long-range electromagnetic sniper." },
  { name: "Red Pulse Laser", tech: 3, slots: 5, sv: 3, range: "Close", dmg: "5 SP", traits: "Energy, Hot (1)", desc: "Rapid-fire close-quarters red laser." },
  { name: "Rotary Minigun", tech: 3, slots: 7, sv: 4, range: "Medium", dmg: "4 SP", traits: "Ballistic, Hot (1), Jamming, Multi-Attack (2), Pinning", desc: "Hail of ballistic fire attacking twice per turn." },
  { name: "Smuggling Hold", tech: 3, slots: 5, sv: 2, range: "—", dmg: "—", traits: "Passive", desc: "+8 Cargo; hidden from inspections, Scanners, Hacking, Optics." },
  { name: "Spider Locomotion System", tech: 3, slots: 4, sv: 4, range: "—", dmg: "—", traits: "Passive", desc: "Grants Climbing Trait; ignores Difficult Terrain." },
  { name: "Target Painter", tech: 3, slots: 2, sv: 3, range: "Close", dmg: "—", traits: "2 EP Turn, Targeter", desc: "Allied Missile attacks auto-hit (11–19) with Guided." },
  { name: "Vectored Thrust Unit", tech: 3, slots: 4, sv: 5, range: "—", dmg: "—", traits: "Free Action, Hot (2)", desc: "Jump over terrain, buildings, and obstacles." },
  // T4
  { name: "Advanced Fabrication Arm", tech: 4, slots: 3, sv: 3, range: "Close", dmg: "—", traits: "2–4 EP", desc: "Patch 7 SP (Turn), Repair T1–4 System/Module or Chassis." },
  { name: "Anti-Mech Mine Layer", tech: 4, slots: 5, sv: 4, range: "Close", dmg: "5 SP", traits: "1 EP Short, Uses (5)", desc: "Lays proximity cluster mines triggering on heavy targets." },
  { name: "Automated Weapon Turret", tech: 4, slots: 5, sv: 2, range: "Varies", dmg: "2–6 SP", traits: "A.I. Independent", desc: "MG (5/2), Green Laser (7/3), or 120mm (9/4); fires on own turn." },
  { name: "CACB Laser", tech: 4, slots: 7, sv: 5, range: "Long", dmg: "5 SP+", traits: "Energy, Hot (2)", desc: "+5 SP DMG per consecutive turn hitting same target." },
  { name: "Corpo Body Kit", tech: 4, slots: 3, sv: 3, range: "—", dmg: "—", traits: "Passive", desc: "Disguise Mech as any T3–T4 corpo Mech." },
  { name: "EM Hardening", tech: 4, slots: 3, sv: 2, range: "—", dmg: "—", traits: "Passive", desc: "Immune to EMP effects and Ion Trait." },
  { name: "Grav Assisted Cargo Bay", tech: 4, slots: 5, sv: 4, range: "—", dmg: "—", traits: "Passive", desc: "Increases Mech Cargo Capacity by +20." },
  { name: "Hover Locomotion System", tech: 4, slots: 5, sv: 4, range: "—", dmg: "—", traits: "Passive", desc: "Grants Hover Trait over terrain, obstacles, and water." },
  { name: "Laser Anti-Missile System", tech: 4, slots: 2, sv: 3, range: "—", dmg: "—", traits: "1 EP Reaction", desc: "Destroys incoming Missile attack automatically." },
  { name: "Needle Missile Pod", tech: 4, slots: 3, sv: 4, range: "Long", dmg: "1 SP ×6", traits: "Guided, Targeter, Uses (30)", desc: "Fire up to 6 auto-hitting nano-missiles (no LOS needed)." },
  { name: "Radomes", tech: 4, slots: 3, sv: 3, range: "Region", dmg: "—", traits: "Passive", desc: "Extends Communicator range to entire Region Map (incl. Crawler)." },
  { name: "Railgun", tech: 4, slots: 9, sv: 8, range: "Long", dmg: "9 SP", traits: "Ballistic, Hot (2)", desc: "Devastating high-velocity magnetic slug." },
  { name: "Shield Dome", tech: 4, slots: 4, sv: 4, range: "Close", dmg: "—", traits: "X EP Turn, Shield", desc: "Projects Shield Dome with 2×EP SP protecting Close Range." },
  { name: "Snub-Nosed Blue Laser", tech: 4, slots: 5, sv: 2, range: "Medium", dmg: "3 SP", traits: "Energy, Hot (3)", desc: "Deals 2× DMG against targets in Close Range." },
  { name: "Stabilising Locomotion", tech: 4, slots: 5, sv: 3, range: "—", dmg: "—", traits: "3 EP Turn", desc: "Dig in (Immobile): -2 SP incoming DMG (min 1) & +2 SP first attack." },
  { name: "Tesla Coils", tech: 4, slots: 5, sv: 3, range: "Med / Close", dmg: "4/3/2 SP", traits: "2–3 EP Turn, Shield", desc: "Arc lightning to 3 targets, recharge 2 EP, or 3 SP electrical aura." },
  // T5
  { name: "Amphibious Locomotion", tech: 5, slots: 5, sv: 3, range: "—", dmg: "—", traits: "Passive, Amphibious", desc: "Move on land and indefinitely at any depth underwater." },
  { name: "Blue Beam Laser", tech: 5, slots: 7, sv: 4, range: "Long", dmg: "X SP", traits: "Hot (X)", desc: "Choose X Heat (up to Cap) to deal X SP damage." },
  { name: "Ejector Pod", tech: 5, slots: 3, sv: 3, range: "—", dmg: "—", traits: "Reaction, Escape", desc: "Armoured 5 SP pod ejects Pilot safely to Long/Far Range." },
  { name: "Fabrication Bay", tech: 5, slots: 7, sv: 5, range: "Close", dmg: "—", traits: "3 EP Short", desc: "Mobile repair bay for allies: +15 SP, +2 EP, or repair T1–5 parts." },
  { name: "Ion Cannon", tech: 5, slots: 5, sv: 4, range: "Long", dmg: "3 SP", traits: "Anti-Shielding, Energy, Ion", desc: "Target cannot use EP abilities on next turn." },
  { name: "Mole Torpedo", tech: 5, slots: 6, sv: 5, range: "Long", dmg: "7 SP", traits: "Anti-Shielding, Guided, Missile, Targeter, Uses (6)", desc: "Burrowing bunker-buster that bypasses shields." },
  { name: "Multi-Function Repair Arm", tech: 5, slots: 3, sv: 3, range: "Close", dmg: "—", traits: "2–4 EP", desc: "Patch 8 SP (Turn), Repair T1–5 System/Module or Chassis." },
  { name: "Monomolecular Blade", tech: 5, slots: 3, sv: 3, range: "Close", dmg: "7 SP", traits: "Deadly, Energy, Melee, Wield", desc: "Slices through Mechs like butter; destroys on 20." },
  { name: "Multi-Phase Shield", tech: 5, slots: 6, sv: 5, range: "—", dmg: "—", traits: "3 EP Reaction, Shield", desc: "Roll d20 to block/reflect ANY attack type." },
  { name: "Plasma Cannon", tech: 5, slots: 6, sv: 5, range: "Medium", dmg: "5 SP", traits: "Burn (2), Explosive (2), Hot (2), Overheat", desc: "Coats area in sun-hot plasma." },
  { name: "Reflective Shielding", tech: 5, slots: 4, sv: 3, range: "Close", dmg: "—", traits: "2 EP Reaction, Shield", desc: "Reflects Ballistic/Energy hits back at attacker (2× on 20)." },
  // T6
  { name: "120mm Heavy Autocannon", tech: 6, slots: 14, sv: 7, range: "Long", dmg: "6 SP", traits: "Ballistic, Explosive (1), Jamming, Multi-Attack (3)", desc: "Fires 3 explosive 120mm salvos per Turn Action." },
  { name: "Executive Body Kit", tech: 6, slots: 3, sv: 3, range: "—", dmg: "—", traits: "Passive", desc: "Disguise Mech as any T5–T6 or executive Mech." },
  { name: "Experimental Particle Beam", tech: 6, slots: 12, sv: 10, range: "Long", dmg: "2d20 SP", traits: "Energy, Explosive (1d20), Heat Spike, Hot (1d20), Unwieldy", desc: "Theoretical Sakura molecular scrambler." },
  { name: "Experimental Teleport Hold", tech: 6, slots: 5, sv: 4, range: "—", dmg: "—", traits: "3 EP Turn", desc: "+10 Cargo; teleport carried cargo/people to Crawler (20 = duplicate, 1 = destroyed)." },
  { name: "Matter Phase Shield", tech: 6, slots: 4, sv: 4, range: "Close", dmg: "3×EP SP", traits: "X EP / 2 EP Reaction, Shield", desc: "Disintegrate Close targets or block/destroy Melee/Ballistic/Missile." },
  { name: "N15 Fat Boy", tech: 6, slots: 10, sv: 15, range: "Far", dmg: "Total", traits: "Turn, Guided, Missile, Targeter", desc: "Tactical nuke; destroys EVERYTHING within Long Range & irradiates. One use." },
  { name: "Nanite Repair Arm", tech: 6, slots: 3, sv: 3, range: "Close", dmg: "—", traits: "2–4 EP", desc: "Patch 10 SP (Turn), Repair ANY Tech System/Module or Chassis." },
  { name: "Teleportation Pod", tech: 6, slots: 3, sv: 3, range: "—", dmg: "—", traits: "2 EP Reaction, Escape", desc: "Teleports Pilot directly back to Crawler Teleportation Bay." }
];

const MECH_MODULES = [
  // T1 Detailed
  { name: "Comms Module", tech: 1, slots: 1, sv: 1, page: "p. 190", traits: "Free // Long // Communicator // Recommended", desc: "Voice, text, and data comms via HUD. Required to talk to allies from Mech." },
  { name: "Eggs Mayhem", tech: 1, slots: 1, sv: 3, page: "p. 190", traits: "2 EP Turn // Medium // Hacking", desc: "Hack Mech/database to read data; roll d20 to ask up to 5 truthful questions." },
  { name: "Equipment Locker", tech: 1, slots: 1, sv: 1, page: "p. 190", traits: "Passive", desc: "Stores up to 10 pieces of Pilot Equipment in your Mech's cockpit." },
  { name: "Firewall", tech: 1, slots: 1, sv: 2, page: "p. 191", traits: "2 EP Reaction // Medium // Hacking", desc: "Roll d20 to block incoming Hacking attempts against you or allies." },
  { name: "Personal Recreation Device", tech: 1, slots: 1, sv: 1, page: "p. 191", traits: "1 EP Short", desc: "Relax into a flow state; re-roll your next die roll (accept 2nd result)." },
  { name: "Reactor Flare", tech: 1, slots: 1, sv: 1, page: "p. 191", traits: "1 EP Turn // Long", desc: "Fires daylight-bright flare visible from Far Range & adjacent Region points for 1 hr." },
  { name: "Self-Destruct", tech: 1, slots: 1, sv: 1, page: "p. 192", traits: "Reaction", desc: "Detonate Mech (destroyed); deals Max Heat Cap SP to Close Range & irradiates area." },
  { name: "Survey Scanner", tech: 1, slots: 1, sv: 3, page: "p. 192", traits: "2 EP Short // Long // Scanner", desc: "Scan a point of interest; roll d20 to ask up to 5 truthful questions about it." },
  { name: "Weapon Link", tech: 1, slots: 1, sv: 3, page: "p. 193", traits: "Turn // Hot (X) // Heat Spike", desc: "Link identical Weapons Systems to fire simultaneously (+1 Heat per weapon + Heat Check)." },
  { name: "Zoom Optics", tech: 1, slots: 1, sv: 2, page: "p. 193", traits: "1 EP Free // Optics", desc: "+1 Range Band (max Long) for 1 weapon & zoom vision for 1 hour." },
  // T2 Indexed
  { name: "Barometric Weather Sensor", tech: 2, slots: 1, sv: 1, page: "p. 193", traits: "Passive // Scanner", desc: "Predicts weather and alerts to incoming rad storms/hazards." },
  { name: "Damage Assessor", tech: 2, slots: 1, sv: 1, page: "p. 193", traits: "1 EP Turn // Medium // Scanner", desc: "Reveals target Mech's full stats, parts, SP/EP/Heat, and Conditions." },
  { name: "Deep Survey Scanner", tech: 2, slots: 1, sv: 2, page: "p. 194", traits: "2 EP Short // Long // Scanner", desc: "Maps underground caves, bunkers, and ruins." },
  { name: "Energy Cell", tech: 2, slots: 1, sv: 2, page: "p. 194", traits: "Reaction", desc: "Destroy module to immediately restore +3 EP." },
  { name: "Evasion Protocols", tech: 2, slots: 1, sv: 1, page: "p. 194", traits: "Reaction // Heat Spike // Hot (2)", desc: "Force an attacker who hit you to re-roll and take the lower result." },
  { name: "Hull Magnetiser", tech: 2, slots: 1, sv: 2, page: "p. 194", traits: "2 EP Turn", desc: "Increase Cargo Cap by your System Slot Value for 1 hour." },
  { name: "IR Night Vision Optics", tech: 2, slots: 1, sv: 2, page: "p. 195", traits: "1 EP Free // Far // Optics", desc: "See in total darkness up to Far Range for 1 hour." },
  { name: "M315 Motion Scanner", tech: 2, slots: 1, sv: 2, page: "p. 195", traits: "1 EP Turn // Medium // Scanner", desc: "Detects moving People/Mechs in an area." },
  { name: "Metal Detector", tech: 2, slots: 1, sv: 2, page: "p. 195", traits: "Passive / 2 EP Short // Scanner", desc: "Auto-alerts to salvage; active scan reveals hidden Scrap, mines, or ambushes." },
  { name: "Navigation Module", tech: 2, slots: 1, sv: 2, page: "p. 196", traits: "1 EP Turn // Medium // Scanner", desc: "Plots safest route to known locations, settlements, or salvage spots." },
  { name: "Pinpoint Targeter", tech: 2, slots: 1, sv: 3, page: "p. 196", traits: "3 EP Turn // Targeter", desc: "Targeted attack damages (or destroys on 20) a specific System/Module." },
  { name: "Projection Array", tech: 2, slots: 1, sv: 1, page: "p. 196", traits: "1 EP Turn // Long", desc: "Projects video & sound from mini-discs onto a surface." },
  { name: "Reactor Overload", tech: 2, slots: 1, sv: 3, page: "p. 196", traits: "2 EP Turn // Medium // Hacking", desc: "Forces target Mech to roll on the Reactor Overload Table." },
  { name: "Reactor Safety Protocols", tech: 2, slots: 1, sv: 2, page: "p. 197", traits: "Passive", desc: "Roll on a safer, mitigated Reactor Overload Table." },
  { name: "Sleeping Beauty", tech: 2, slots: 1, sv: 2, page: "p. 197", traits: "2 EP Reaction", desc: "Feign Shutdown for you & Close allies; immune to Scanners/Targeters/Hacking." },
  { name: "Video Recording Array", tech: 2, slots: 1, sv: 1, page: "p. 197", traits: "1 EP Turn // Far", desc: "Records 1 hour of video/audio onto a mini-disc." },
  // T3 Indexed
  { name: "Advanced Weapon Link", tech: 3, slots: 2, sv: 3, page: "p. 198", traits: "Turn // Hot (X) // Heat Spike", desc: "Link any number of DIFFERENT Weapons Systems to fire together." },
  { name: "Auto-Doctor", tech: 3, slots: 2, sv: 4, page: "p. 198", traits: "2 EP // Close", desc: "Internal medical A.I.: Heal 10 HP, heal Minor Injury, First Aid (4 HP Free), or Therapy." },
  { name: "Comms Tapper", tech: 3, slots: 1, sv: 2, page: "p. 199", traits: "2 EP Turn // Long // Hacking", desc: "Listen in on target's comms traffic for 10 minutes." },
  { name: "Concealed Locker", tech: 3, slots: 2, sv: 3, page: "p. 199", traits: "Passive", desc: "Stores 6 Pilot Equipment hidden from inspections and scanners." },
  { name: "Coolant Flow Manifold", tech: 3, slots: 1, sv: 2, page: "p. 199", traits: "1–2 EP", desc: "Coolant Flow (2 EP Free): -4 Heat. Coolant Flush (1 EP Short): 0 Heat." },
  { name: "ECM Transmitter", tech: 3, slots: 1, sv: 3, page: "p. 199", traits: "3 EP Turn // Long", desc: "Jams enemy Targeter, Hacking, Shield, and Communicator abilities for 10 min." },
  { name: "Emergency Power Conduit", tech: 3, slots: 2, sv: 3, page: "p. 199", traits: "Passive", desc: "Allows movement & removes Vulnerable while Shutdown." },
  { name: "Encrypted Comms", tech: 3, slots: 1, sv: 2, page: "p. 200", traits: "Passive", desc: "Comms cannot be tapped, hacked, or scanned." },
  { name: "Hacking Repeater Node", tech: 3, slots: 1, sv: 2, page: "p. 200", traits: "1 EP Free // Long // Hacking", desc: "Allies in Long Range may originate Comms/Hacking/Scanner/Optics from your Mech." },
  { name: "Multi-Targeter", tech: 3, slots: 1, sv: 3, page: "p. 200", traits: "X EP Turn // Targeter", desc: "Attack different targets with multiple weapons (1 EP per weapon)." },
  { name: "Offensive Protocols", tech: 3, slots: 1, sv: 2, page: "p. 200", traits: "Free // Heat Spike // Hot (2)", desc: "Next attack with chosen weapon deals +Weapon Tech Level SP damage." },
  { name: "Panda Sneeze", tech: 3, slots: 1, sv: 2, page: "p. 201", traits: "2 EP Turn // Medium // Hacking", desc: "Hack target Mech/database to manipulate up to 5 pieces of data." },
  { name: "Sonic Screecher", tech: 3, slots: 1, sv: 2, page: "p. 201", traits: "2 EP Turn // Medium", desc: "Stuns or incapacitates hearing creatures/People (not Mechs/Bio-Titans/Meld)." },
  { name: "Voice Modulator", tech: 3, slots: 1, sv: 1, page: "p. 202", traits: "Free Action", desc: "Disguise outgoing voice comms." },
  // T4 Indexed
  { name: "Aardvark's Tongue", tech: 4, slots: 1, sv: 2, page: "p. 202", traits: "4 EP Turn // Close // Hacking", desc: "Union hacking virus that immobilises 1–3 target Mechs for 10 min." },
  { name: "Adv. Reactor Safety Protocols", tech: 4, slots: 2, sv: 2, page: "p. 202", traits: "Passive", desc: "Hyper-efficient alternate Reactor Overload Table." },
  { name: "Alpha Strike Module", tech: 4, slots: 1, sv: 2, page: "p. 203", traits: "X EP Turn // Hot (X) // Targeter", desc: "Fire ALL mounted Weapons Systems in one Turn Action." },
  { name: "Auto-Repair Droid", tech: 4, slots: 2, sv: 3, page: "p. 203", traits: "2 EP Turn", desc: "Each turn for 10 min: +6 SP, repair T1–4 part, or -2 Heat." },
  { name: "Dash Protocols", tech: 4, slots: 1, sv: 1, page: "p. 203", traits: "Free // Heat Spike // Hot (2)", desc: "Move an additional Range Band this turn." },
  { name: "EM Self-Destruct", tech: 4, slots: 1, sv: 2, page: "p. 203", traits: "Reaction", desc: "Destroy Mech to Shutdown all Mechs/electronics/Meld in Med Range for 10 min." },
  { name: "Laser Guidance", tech: 4, slots: 1, sv: 2, page: "p. 204", traits: "3 EP Free // Long // Targeter", desc: "Next attack against target automatically hits (11–19)." },
  { name: "Mech Scrambler", tech: 4, slots: 1, sv: 2, page: "p. 204", traits: "X EP Turn // Close // Hacking", desc: "2 EP/target (up to 4): forces enemy Mechs to attack allies or go haywire." },
  { name: "MRSI Co-Ordinator", tech: 4, slots: 1, sv: 2, page: "p. 204", traits: "4 EP Turn // Medium // Targeter", desc: "You and up to 2 Allied Mechs immediately attack target." },
  { name: "Thermal Optics", tech: 4, slots: 1, sv: 1, page: "p. 204", traits: "1 EP Free // Long // Optics", desc: "See heat signatures through fog, darkness, and walls for 1 hr." },
  { name: "Weapon Guidance", tech: 4, slots: 1, sv: 1, page: "p. 205", traits: "1 EP Free // Targeter // Guided", desc: "Grant a Weapon System the Guided Trait (no LOS needed)." },
  // T5 Indexed
  { name: "Adv. Targeting Array", tech: 5, slots: 2, sv: 2, page: "p. 205", traits: "Targeter", desc: "Combines Pinpoint Targeter, Multi-Targeter, and Laser Guidance." },
  { name: "He2 Coolant Flush", tech: 5, slots: 1, sv: 2, page: "p. 205", traits: "Reaction // Uses (3)", desc: "Instantly reduce Mech Heat to 0." },
  { name: "Holo Projector", tech: 5, slots: 1, sv: 2, page: "p. 205", traits: "2 EP Turn // Medium", desc: "Project lifelike 3D Mech or Pilot hologram for 24 hours." },
  { name: "Multi-Optics", tech: 5, slots: 2, sv: 2, page: "p. 205", traits: "Optics", desc: "Combines Zoom, Thermal, and IR Night Vision Optics." },
  { name: "Neuralink Communicator", tech: 5, slots: 2, sv: 3, page: "p. 206", traits: "Free // Long // Communicator", desc: "Telepathic, encrypted, modulated comms; detachable." },
  { name: "Omega Push Module", tech: 5, slots: 2, sv: 2, page: "p. 206", traits: "Heat Spike", desc: "Combines Evasion, Offensive, and Dash Protocols." },
  // T6 Indexed
  { name: "DDR Module", tech: 6, slots: 1, sv: 1, page: "p. 206", traits: "1 EP Turn", desc: "Dynamic Diode Rotarisation—perform impressive Mech dances." },
  { name: "Matter Phaser", tech: 6, slots: 2, sv: 3, page: "p. 206", traits: "4 EP Turn", desc: "Phase through walls, structures, and Mechs (cannot attack while phased)." },
  { name: "Reaction Protocols", tech: 6, slots: 1, sv: 2, page: "p. 207", traits: "3 EP Reaction // Heat Spike // Hot (2)", desc: "Attack or activate any System/Module as a Reaction resolving first." },
  { name: "Reactor Transference", tech: 6, slots: 2, sv: 2, page: "p. 207", traits: "Passive", desc: "Pay EP costs with 2× Heat, or pay Heat costs with 1× EP." }
];

