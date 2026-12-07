import type { Project } from "./portfolio";
export const recoveredProjects: Project[] = [
  {
    "order": 8,
    "slug": "rtx-drone-integration",
    "title": "RTX AVC Drone Integration",
    "discipline": "Robotics / Mechanical Integration",
    "year": "2026",
    "excerpt": "On our competition drone, I work on custom mechanical geometry and the interfaces that help the team's hardware fit together.",
    "tags": [
      "SolidWorks",
      "UAV",
      "Mechanical packaging",
      "Design iteration"
    ],
    "imageUrl": "/projects/flagships/rtx-platform-r31.webp",
    "mediaFullUrl": "/projects/flagships/originals/rtx-platform-r31.webp",
    "mediaAlt": "Isometric CAD view of the RTX AVC quadrotor platform with propeller guards and integrated subsystems",
    "mediaCaption": "The full drone gives me the context to work through parts and interfaces with the rest of the team.",
    "mediaFit": "contain",
    "featured": true,
    "featuredRank": 1,
    "hideIntroSections": true,
    "size": "standard",
    "overviewHeading": "Making room for the whole system",
    "overview": [
      "I work on mechanical packaging and custom hardware interfaces. The full-aircraft assembly gives me a shared frame to develop my own arm geometry and guard concepts alongside the team's subsystems.",
      "I use manufacturer models and electronics as fit references while I develop the custom geometry and interfaces."
    ],
    "analysisHeading": "Following the design",
    "analysis": [
      "I keep earlier assembly exports so I can compare packaging decisions over time. The arm, service mount, and guard views make it easier to talk through the details than a single full-platform screenshot."
    ],
    "storySections": [
      {
        "id": "platform-integration",
        "eyebrow": "Platform integration",
        "title": "Start with the whole aircraft.",
        "body": [
          "The frame, guards, electronics, and sensors share the same space. I work on custom arm geometry and mechanical interfaces within the team's assembly. The carrier study isolates the support structure and its mounting interfaces."
        ],
        "figures": [
          {
            "src": "/projects/flagships/rtx-platform-readable-structure.webp",
            "alt": "Readable structural CAD export of the full RTX AVC quadrotor",
            "caption": "Full-platform CAD: the team's frame, arms, landing structure, and guards set the packaging envelope.",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/rtx-carrier-c162.webp",
            "fullSrc": "/projects/flagships/originals/rtx-carrier-c162.webp",
            "alt": "Standalone CAD view of the RTX mechanical carrier candidate with mounting posts and crossmembers",
            "caption": "C162 carrier candidate: mechanical support structure shown apart from the aircraft assembly.",
            "fit": "contain"
          }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "mechanical-detail",
        "eyebrow": "Mechanical detail",
        "title": "The sensor mount and custom arm, up close.",
        "body": [
          "The D455 service mount is one of the interfaces I worked through: it has to attach to the structure and leave the sensor in a useful position. My custom arm geometry is another piece of the same packaging problem."
        ],
        "figures": [
          {
            "src": "/projects/flagships/rtx-sensor-mount-c222.webp",
            "fullSrc": "/projects/flagships/originals/rtx-sensor-mount-c222.webp",
            "alt": "Detailed CAD view of a D455 sensor service mount and its attachment features",
            "caption": "C222 service mount: the sensor and its attachment features in one view.",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/rtx-custom-arm-r36.webp",
            "fullSrc": "/projects/flagships/originals/rtx-custom-arm-r36.webp",
            "alt": "Custom curved arm geometry from the RTX AVC mechanical design study",
            "caption": "R36: a custom arm geometry study developed for the platform.",
            "fit": "contain"
          }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "guard-iteration",
        "eyebrow": "Design iteration",
        "title": "Keep the rim. Remove material below it.",
        "body": [
          "The raised-rim revision removes material below the blade-height band, leaving full-height end webs and spoke braces. Its recorded CAD volume is about 34% lower than the preceding full-height version, with the mounting pad and holes retained.",
          "The segmented concept below shows an earlier approach. The volume comparison is against the full-height predecessor, not the segmented concept."
        ],
        "figures": [
          {
            "src": "/projects/flagships/rtx-guard-earlier-r34.webp",
            "fullSrc": "/projects/flagships/originals/rtx-guard-earlier-r34.webp",
            "alt": "Earlier segmented propeller guard candidate in CAD",
            "caption": "Earlier R34 segmented guard: an earlier take on the same packaging problem.",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/rtx-guard-prototype.webp",
            "fullSrc": "/projects/flagships/originals/rtx-guard-prototype.webp",
            "alt": "Isometric CAD export of the current raised-rim propeller guard prototype",
            "caption": "Raised-rim guard geometry with end webs and spoke braces.",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/rtx-guard-layout-d40.webp",
            "alt": "Plan view schematic of the nominal four-arm guard layout and static rotor envelopes",
            "caption": "D40 plan view: the guard layout around the four static rotor envelopes.",
            "fit": "contain"
          }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "current-work",
        "eyebrow": "Still in progress",
        "title": "The guard still needs a fit check.",
        "body": [
          "Before we print it, we need to check the fit around the motors and propellers, make sure the fasteners are accessible, and choose a print orientation."
        ]
      }
    ],
    "figures": [],
    "headerImage": {
      "src": "/projects/flagships/rtx-platform-r31.webp",
      "alt": "Isometric CAD view of the RTX AVC quadrotor platform with propeller guards and integrated subsystems",
      "caption": "Team assembly | CAD design review",
      "fit": "contain",
      "fullSrc": "/projects/flagships/originals/rtx-platform-r31.webp"
    },
    "storyLayout": "editorial"
  },
  {
    "order": 9,
    "slug": "gripper-linkage-development",
    "title": "Gripper Linkage Development",
    "discipline": "Mechanism Design / CAD Verification",
    "year": "2026",
    "excerpt": "I designed a servo-to-carriage linkage from measured interfaces, then checked the CAD exports and motion sweeps.",
    "tags": [
      "SolidWorks",
      "Linkages",
      "Parametric CAD",
      "Mechanisms"
    ],
    "imageUrl": "/projects/recovered/servo-linkage.webp",
    "mediaAlt": "Gripper Linkage Development \u2014 project evidence",
    "mediaFit": "contain",
    "featured": false,
    "size": "standard",
    "overviewHeading": "The project",
    "overview": [
      "This mechanism study connects an existing servo hub to opposed gripper carriages. The link geometry was derived from the actual pivot axes rather than a sketch of the intended arrangement.",
      "A separate test assembly preserved the source assembly and used two references to the same editable link part. This servo-linkage iteration is distinct from the later worm-gripper architecture in the drone."
    ],
    "analysisHeading": "Approach and current state",
    "analysis": [
      "The final part uses a shared thickness and pivot-spacing parameter, fully defined sketches, and rounded pad-to-body transitions. Native geometry was compared with STEP and STL exports.",
      "The design is a geometrically checked prototype. Printed material properties, loaded clearances, fastener packaging, fatigue, and gripping force were not qualified by these CAD checks."
    ],
    "storySections": [
      {
        "eyebrow": "Part definition",
        "title": "One part, two mirrored functions.",
        "body": [
          "A 61.1875 mm pivot spacing connects the measured servo and carriage interfaces. The 3 mm body and 12 mm pivot pads carry two 4.3 mm through holes.",
          "The exported STL had no boundary or nonmanifold edges and its volume was within 0.05% of the native solid. This checks export fidelity, not structural capacity."
        ],
        "figure": {
          "src": "/projects/recovered/servo-link.webp",
          "alt": "Parametric servo-to-carriage link",
          "caption": "Native link part from the October 13 verification package.",
          "fit": "contain"
        },
        "figureSide": "left",
        "technicalDetails": [
          {
            "label": "Pivot spacing",
            "value": "61.1875 mm"
          },
          {
            "label": "Link thickness",
            "value": "3 mm"
          },
          {
            "label": "Native solid volume",
            "value": "1,789.685 mm\u00b3"
          }
        ]
      },
      {
        "eyebrow": "Iteration",
        "title": "Motion checks expose the limits.",
        "body": [
          "The preserved motion sweeps and closing-boundary refinement document where the tested geometry can travel. They keep a successful static pose from becoming an unsupported claim about the whole mechanism.",
          "Later worm-drive studies remain a separate design branch with their own contact, spring, thrust-path, and self-locking questions."
        ]
      }
    ],
    "figures": []
  },
  {
    "order": 10,
    "slug": "isame-camera-integration",
    "title": "ISAME Motion Systems and Enclosure",
    "discipline": "Mechanical Systems / Motion / Enclosure Design",
    "year": "2026",
    "excerpt": "I work on the motion system and enclosure for our team's additive-manufacturing experiment designed for the International Space Station.",
    "tags": [
      "SolidWorks",
      "Motion systems",
      "Enclosure design",
      "ANSYS"
    ],
    "imageUrl": "/projects/flagships/isame-motion-xy-2026-10.webp",
    "mediaAlt": "CAD assembly of ISAME X-Y motion rails, motors, lead screws, and central build hardware",
    "mediaCaption": "Motion-system design-review CAD: one view of the wider printer assembly.",
    "mediaFit": "contain",
    "featured": true,
    "featuredRank": 2,
    "hideIntroSections": true,
    "size": "standard",
    "overviewHeading": "A printer built around its motion system",
    "overview": [
      "ISAME is our team's additive-manufacturing experiment for the International Space Station. I've been working on the printer's motion system and enclosure, where the rails, drive hardware, plates, and mounts all have to fit together.",
      "I like that this work moves from the big layout into the details: checking the assembly, revising interfaces, and using analysis to ask better questions about the design."
    ],
    "analysisHeading": "Designing around the machine",
    "analysis": [
      "The design reviews bring rails, lead screws, motors, plates, and enclosure framing into one machine. I've also used ANSYS thermal and structural studies to look more closely at the design."
    ],
    "storySections": [
      {
        "id": "motion-systems",
        "eyebrow": "Motion systems",
        "title": "Rails, screws, and motors all have to fit around the stage.",
        "body": [
          "My ISAME work centers on motion systems and the enclosure. Rails, lead screws, motors, and mounting plates meet in the same assembly, so I work through their interfaces together. The opening image shows the X-Y layout; this view isolates the Z-stage interfaces."
        ],
        "figures": [
          {
            "src": "/projects/flagships/isame-motion-z-2026-10.webp",
            "fullSrc": "/projects/flagships/originals/isame-motion-z-2026-10.webp",
            "alt": "Orthographic CAD view of the ISAME Z motion-stage assembly",
            "caption": "Z stage: a closer look at the vertical drive and mounting interfaces.",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/isame-z-motion-nov17.webp",
            "alt": "November 17 CAD close-up of the ISAME Z-axis lead screws, motor, rail, and stage interfaces",
            "caption": "November 17 review: the Z-axis drive, rails, and carriage interfaces in the full assembly.",
            "fit": "contain"
          }
        ],
        "figureLayout": "wide"
      },
      {
        "id": "enclosure-structure",
        "eyebrow": "Enclosure",
        "title": "Build the enclosure around the motion hardware.",
        "body": [
          "I treated the frame, base, and plates as working parts of the machine from the start. As the assembly developed, I revised side panels and mounting features around the motion hardware."
        ],
        "figures": [
          {
            "src": "/projects/flagships/isame-enclosure-frame-2026-10.webp",
            "fullSrc": "/projects/flagships/originals/isame-enclosure-frame-2026-10.webp",
            "alt": "Isometric CAD of the ISAME enclosure frame and base plate",
            "caption": "Starting with the frame and base made the structural interfaces clear.",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/isame-enclosure-plates-2026-10.webp",
            "alt": "CAD enclosure and plate assembly with side panels, top bracing, and corner interfaces",
            "caption": "Side plates and braces bring the enclosure into the assembly.",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/isame-enclosure-nov10.webp",
            "alt": "November CAD view of ISAME enclosure with panels, frame, and base",
            "caption": "November 10 mechanical meeting: enclosure frame, plates, and base.",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/isame-baseplate-exploded-2026-10.webp",
            "alt": "Exploded CAD view of layered ISAME base plates and support rails",
            "caption": "Exploded base-plate stack: the layers and support rails are visible separately.",
            "fit": "contain"
          }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "printer-head",
        "eyebrow": "Print head",
        "title": "Bring the head and motion hardware together.",
        "body": [
          "The print-head assembly is team context for my motion and enclosure work. I review the structure around it alongside the motion hardware, where the parts share mounting space and assembly interfaces."
        ],
        "figure": {
          "src": "/projects/flagships/isame-printerhead-integration-2026-10.webp",
          "alt": "CAD view of the ISAME print head, surrounding frame, and integrated mechanical components",
          "caption": "Print-head assembly: the nozzle, surrounding structure, and nearby mechanical hardware in one CAD view.",
          "fit": "contain"
        },
        "figureSide": "right"
      },
      {
        "id": "analysis-evidence",
        "eyebrow": "Analysis",
        "title": "Heat and structure in the design review.",
        "body": [
          "Our design reviews included heat-bed simulations with and without insulation, plus a structural study of the enclosure."
        ],
        "figures": [
          {
            "src": "/projects/flagships/isame-thermal-no-insulator-2026-11.webp",
            "alt": "ANSYS steady-state thermal result for the ISAME heat bed without insulation",
            "caption": "Heat bed without insulation | ANSYS simulation",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/isame-thermal-insulator-2026-11.webp",
            "alt": "ANSYS steady-state thermal result for the ISAME heat bed with insulation",
            "caption": "Heat bed with insulation | ANSYS simulation",
            "fit": "contain"
          },
          {
            "src": "/projects/flagships/isame-enclosure-structural-static-2026-04.webp",
            "alt": "ANSYS static-structural total-deformation result on an ISAME enclosure component",
            "caption": "Enclosure static-structural result | ANSYS simulation",
            "fit": "contain"
          }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "integration-details",
        "eyebrow": "Integration",
        "title": "There is more to package than the motion system.",
        "body": [
          "Lighting and camera mounts are smaller pieces of the same packaging job. I've been working through where they attach and how they sit alongside the printer's frame and moving hardware."
        ],
        "figures": [
          {
            "src": "/projects/flagships/isame-lighting-layout-2026-10.webp",
            "alt": "ISAME enclosure CAD showing four proposed lighting positions and the print bed",
            "caption": "Lighting layout: four fixtures placed around the print bed.",
            "fit": "contain"
          },
          {
            "src": "/projects/recovered/isame-corner-bracket.webp",
            "alt": "CAD rendering of an ISAME camera corner bracket",
            "caption": "A camera corner mount, one of the smaller interfaces in the enclosure.",
            "fit": "contain"
          }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "current-work",
        "eyebrow": "Still in progress",
        "title": "I’m still working through the assembly.",
        "body": [
          "I’m still working through the motion system, enclosure, and the interfaces between them."
        ]
      }
    ],
    "figures": [],
    "headerImage": {
      "src": "/projects/flagships/isame-motion-xy-2026-10.webp",
      "alt": "CAD assembly of ISAME X-Y motion rails, motors, lead screws, and central build hardware",
      "caption": "Team assembly | CAD design review",
      "fit": "contain"
    },
    "storyLayout": "editorial"
  },
  {
    "order": 11,
    "slug": "pegda-tooling-and-diffusion",
    "title": "PEGDA Tooling and Diffusion",
    "discipline": "Microfluidics / Tooling / Numerical Modeling",
    "year": "2026",
    "excerpt": "I designed a casting fixture and modeled how dye spreads through the assay over time.",
    "tags": [
      "SolidWorks",
      "Microfluidics",
      "Diffusion",
      "Numerical verification"
    ],
    "imageUrl": "/projects/recovered/pegda-assembly.webp",
    "mediaAlt": "PEGDA Tooling and Diffusion \u2014 project evidence",
    "mediaFit": "contain",
    "featured": false,
    "size": "standard",
    "overviewHeading": "The project",
    "overview": [
      "This project connects the geometry of a PEGDA hydrogel casting fixture to the assumptions of a transport model. The CAD package includes native assembly configurations, print meshes, neutral exports, and manufacturing notes.",
      "Casting and assay states are kept separate: the tooling that forms the gel is not assumed to remain around it during the assay. Shared parameters and CAD readback connect the accepted footprint to the diffusion model."
    ],
    "analysisHeading": "Approach and current state",
    "analysis": [
      "The transport study uses a finite initial aqueous dose, an impermeable outer boundary, and illustrative water/gel diffusivities. Concentrations are normalized to the initial source concentration.",
      "The calculation represents a 1 mm common wet-depth slab. The gel is 2 mm tall, with additional fill/vent features; the model is not a full three-dimensional transient prediction. Hydrated geometry, diffusivity, partitioning, adhesion, and convection need experimental verification."
    ],
    "storySections": [
      {
        "eyebrow": "Tooling",
        "title": "Design the whole casting-to-assay sequence.",
        "body": [
          "Separate assembly configurations expose the mold, cured gel, and assay arrangement. Section and exploded exports document the cavity and the sequence for filling, curing, and demolding.",
          "The native parts remain the editable source. STEP, STL, and DXF deliverables carry explicit units; simplified hardware envelopes remain distinguishable from fabrication-ready custom parts."
        ],
        "figure": {
          "src": "/projects/recovered/pegda-section.webp",
          "alt": "Section through the provisional PEGDA fixture",
          "caption": "Provisional CAD geometry for mentor review; materials and manufacturing assumptions remain open.",
          "fit": "contain"
        },
        "figureSide": "left"
      },
      {
        "eyebrow": "Numerical evidence",
        "title": "Refinement and conservation before interpretation.",
        "body": [
          "Baseline spatial refinement changed the compared field by about 0.008 C\u2080; temporal refinement changed it by about 0.000795 C\u2080. Both were below the recorded 0.02 C\u2080 criterion.",
          "The baseline source mean at six hours is 0.4515 C\u2080 under the illustrative coefficients. Halving or doubling gel diffusivity shifts that result, showing why measured material properties matter. Sensitivity cases reused the baseline grid and time schedule rather than receiving independent refinement."
        ],
        "figure": {
          "src": "/projects/recovered/pegda-diffusion.webp",
          "alt": "Normalized PEGDA planar concentration heatmaps",
          "caption": "R001 baseline simulation. Illustrative material inputs; not measured laboratory concentrations.",
          "fit": "contain"
        },
        "figureSide": "left",
        "technicalDetails": [
          {
            "label": "Baseline spatial difference",
            "value": "0.00799 C\u2080"
          },
          {
            "label": "Baseline temporal difference",
            "value": "0.000795 C\u2080"
          },
          {
            "label": "Water / gel diffusivity",
            "value": "5 \u00d7 10\u207b\u00b9\u2070 / 1 \u00d7 10\u207b\u00b9\u2070 m\u00b2/s"
          }
        ]
      }
    ],
    "figures": []
  },
  {
    "order": 12,
    "slug": "cycloidal-actuator",
    "title": "Cycloidal Actuator",
    "discipline": "Robotics / Precision Mechanism Design",
    "year": "2026",
    "excerpt": "I built a cycloidal reducer in CAD and checked its gear profiles, shaft interfaces, and clearances.",
    "tags": [
      "SolidWorks",
      "Cycloidal reduction",
      "Parametric design",
      "Tolerance studies"
    ],
    "imageUrl": "/projects/recovered/cycloidal-actuator.webp",
    "mediaAlt": "Cycloidal Actuator \u2014 project evidence",
    "mediaFit": "contain",
    "featured": false,
    "size": "standard",
    "overviewHeading": "The project",
    "overview": [
      "The actuator study brings a motor, eccentric cam pack, twin cycloid disks, ring pins, and output interfaces into a controlled assembly. Revisions address both the profile geometry and whether the bearing/shaft stack can actually be assembled.",
      "A 35-lobe disk operates within a 36-pin ring. The R03 checkpoint preserves the nominal disk, two-disk assembly, source profile, native readback, and a separate proposed motion-clearance variant."
    ],
    "analysisHeading": "Approach and current state",
    "analysis": [
      "The profile was refined to 61 equation samples per lobe before fitting the native splines. The reported symmetric sampled deviation from the exact equation is 0.0111 mm.",
      "This remains a provisional analysis candidate. The September animation preparation preserved the assembly, but driven motion and the reduction-ratio constraint were not verified. Tolerance, contact stress, lubrication, load sharing, and manufacture remain open."
    ],
    "storySections": [
      {
        "eyebrow": "Geometry",
        "title": "Carry the equation into an editable part.",
        "body": [
          "The native disk combines a 35-lobe perimeter with the bearing bore and six output holes. Saved-file readback records one solid body and a 9 mm thickness.",
          "The design history retains the superseded coarse profile rather than silently replacing its verification record."
        ],
        "figure": {
          "src": "/projects/recovered/cycloid-disk.webp",
          "alt": "Native CAD face of the 35-lobe cycloid disk",
          "caption": "Nominal R03 disk geometry; no manufacturing approval is implied.",
          "fit": "contain"
        },
        "figureSide": "left",
        "technicalDetails": [
          {
            "label": "Disk / ring count",
            "value": "35 lobes / 36 pins"
          },
          {
            "label": "Disk thickness",
            "value": "9 mm"
          },
          {
            "label": "Sampled profile deviation",
            "value": "0.0111 mm maximum"
          }
        ]
      },
      {
        "eyebrow": "Assembly",
        "title": "Clearance belongs to a specific configuration.",
        "body": [
          "The two eccentric centers are opposite and 2.4 mm apart, with a 1 mm axial gap between disks. Those assembly relationships are distinct from a complete driven-motion constraint.",
          "A separate radially modified motion profile produced about 0.030 mm sampled ring-pin clearance in the rigid numerical sweep. It is not evidence that the nominal hardware has that clearance under manufacturing variation or load."
        ],
        "figure": {
          "src": "/projects/recovered/cycloid-pin-assembly.webp",
          "alt": "Transparent cycloidal actuator assembly showing pins and disks",
          "caption": "CAD assembly illustration. Motion, tolerance, and load qualification remain open.",
          "fit": "contain"
        },
        "figureSide": "left"
      },
      {
        "id": "profile-motion",
        "eyebrow": "Motion",
        "title": "Watch the profile move.",
        "body": [
          "I used Desmos to watch the tooth profile move around the pins. It makes the geometry easier to follow than a static CAD view; a driven motion study in SolidWorks is still a separate step."
        ],
        "figureLayout": "wide",
        "video": {
          "src": "/media/projects/cycloidal-actuator/cycloidal-motion.mp4",
          "poster": "/media/projects/cycloidal-actuator/cycloidal-motion-poster.jpg",
          "alt": "Desmos animation showing cycloidal tooth profiles moving around a ring of pins",
          "caption": "Desmos animation · profile motion around the pin ring"
        }
      }
    ],
    "figures": []
  },
  {
    "order": 13,
    "slug": "ball-on-plate-controls",
    "title": "Ball-on-Plate Controls",
    "discipline": "Controls / MATLAB Simulation",
    "year": "2026",
    "excerpt": "I built a ball-on-plate simulator to test tracking, state estimation, and actuator limits.",
    "tags": [
      "MATLAB",
      "PID",
      "LQR",
      "Inverse kinematics"
    ],
    "imageUrl": "/projects/recovered/ball-plate.webp",
    "mediaAlt": "Ball-on-Plate Controls \u2014 project evidence",
    "mediaFit": "contain",
    "featured": false,
    "size": "standard",
    "overviewHeading": "The project",
    "overview": [
      "The simulator separates dynamics, measurement, control, metrics, and rendering. It supports manual commands, discrete PID, and toolbox-free discrete LQR, with center, circle, figure-eight, and other reference paths.",
      "Four-corner inverse kinematics connects a commanded plate tilt to coordinated actuator motion. The visualization combines a three-dimensional replay with position and control histories."
    ],
    "analysisHeading": "Approach and current state",
    "analysis": [
      "Actuator lag, rate limits, mechanical stops, stepper quantization, disturbances, and deterministic noise make the ideal model more informative. Matched controller comparisons report tracking error and control effort.",
      "The dynamics are a decoupled rolling-sphere model, and the crank/rod rendering is a simplified height mapping. The project is a controls simulator rather than a hardware-validated digital twin."
    ],
    "storySections": [
      {
        "eyebrow": "Architecture",
        "title": "Make the control loop inspectable.",
        "body": [
          "The simulation engine can run without the renderer, allowing the same experiment to produce metrics or a replay. Deterministic integration and disturbances make repeat runs comparable.",
          "A best-fit rigid plane resolves nonplanar corner commands, and the residual is reported instead of presenting an impossible rigid plate as exact."
        ]
      },
      {
        "eyebrow": "Experiments",
        "title": "Compare controllers under the same conditions.",
        "body": [
          "The comparison functions use matched trajectories and initial conditions for PID and LQR. The retained demos show basic, intermediate, advanced, and gust-disturbance scenarios.",
          "The existing videos demonstrate simulator behavior. No hardware settling-time, accuracy, or robustness claim is inferred from them."
        ]
      }
    ],
    "figures": []
  },
  {
    "order": 14,
    "slug": "modal-analysis-and-correlation",
    "title": "Modal Analysis and Correlation",
    "discipline": "Finite Element Analysis / Experimental Methods",
    "year": "2026",
    "excerpt": "I compared a plate’s simulated mode shapes with impact-test data and checked their correlation across nine points.",
    "tags": [
      "SolidWorks Simulation",
      "MATLAB",
      "Modal analysis",
      "Experimental correlation"
    ],
    "imageUrl": "/projects/recovered/modal-shape.webp",
    "mediaAlt": "Modal Analysis and Correlation \u2014 project evidence",
    "mediaFit": "contain",
    "featured": false,
    "size": "standard",
    "overviewHeading": "The project",
    "overview": [
      "This ME4005 lab combines a SolidWorks frequency study with MATLAB processing of hammer and accelerometer signals. The analysis retains the prescribed model setup and reports the disagreement with the experimental peaks.",
      "The free-free model uses a 1 cm PVC plate, shell elements, no applied loads or fixtures, and twelve requested modes. The first six solver modes are rigid-body modes; the following flexible modes carry the comparison."
    ],
    "analysisHeading": "Approach and current state",
    "analysis": [
      "The recorded analysis uses a 5 mm global mesh and a signed nine-point first-mode comparison. The Modal Assurance Criterion is 0.97734, indicating strong agreement in the compared shape.",
      "The first three model frequencies are approximately 10\u201315% below the experimental peaks. Shape correlation does not remove that frequency discrepancy. Raw voltage channels are not presented as calibrated force or acceleration."
    ],
    "storySections": [
      {
        "eyebrow": "Comparison",
        "title": "Separate shape agreement from frequency agreement.",
        "body": [
          "The first three flexible model frequencies are 85.38, 120.71, and 166.19 Hz. Native solver exports and the measured-point mapping keep the comparison traceable.",
          "The high MAC describes the signed shape at nine compared points. Material assumptions, boundary conditions, measurement locations, and experimental setup remain relevant to the frequency offset."
        ],
        "technicalDetails": [
          {
            "label": "First-mode nine-point MAC",
            "value": "0.97734"
          },
          {
            "label": "First flexible mode",
            "value": "85.38 Hz"
          },
          {
            "label": "Global mesh",
            "value": "5 mm"
          }
        ]
      },
      {
        "eyebrow": "Signal processing",
        "title": "Keep the analysis reproducible.",
        "body": [
          "The MATLAB workflow retains its time range, window, FFT ratio, and frequency-axis definition. The report combines time histories, the imaginary FRF, mode views, and numerical checks.",
          "Independent arithmetic checks support the exported results. The saved native part and result files are preserved, while the original report explicitly leaves one final native close/reopen attempt unconfirmed."
        ],
        "figure": {
          "src": "/projects/recovered/modal-frf.webp",
          "alt": "MATLAB frequency-response plot from the impact-test analysis",
          "caption": "Recorded FRF processing. Physical amplitudes require sensor calibration.",
          "fit": "contain"
        },
        "figureSide": "left"
      }
    ],
    "figures": []
  },
  {
    "order": 15,
    "slug": "nudge-desktop-companion",
    "title": "Nudge Desktop Companion",
    "discipline": "Software / AI Tools",
    "year": "2026",
    "excerpt": "I built a Windows helper that can see the active app, answer out loud, and follow the cursor around.",
    "tags": [
      "C#",
      "WPF",
      "Voice interfaces",
      "Desktop software"
    ],
    "imageUrl": "/projects/recovered/engineering-clicky.webp",
    "mediaAlt": "Nudge desktop interface checkpoint",
    "mediaFit": "contain",
    "featured": false,
    "size": "standard",
    "overviewHeading": "The project",
    "overview": [
      "Nudge is a tray-based Windows application for asking a short question in the context of the screen. Its source separates audio capture, screen capture, backend communication, speech playback, and overlay presentation.",
      "The application supports a local-provider path and a Worker-backed path through a shared backend interface. That keeps the desktop interaction independent of where provider calls are made."
    ],
    "analysisHeading": "Design decisions",
    "analysis": [
      "A model-proposed pointer target can be refined with Windows UI Automation. The refinement is bounded by a short timeout and falls back to the original target if the UI lookup fails.",
      "Setup checks the backend health and diagnostics endpoints before saving a Worker URL. The repository also includes deterministic coordinate/setup simulations, installer scripts, and update handling."
    ],
    "storySections": [
      {
        "eyebrow": "System design",
        "title": "Pointing is a coordinate problem as well as a language problem.",
        "body": [
          "A useful reply needs to land on the intended control across display arrangements. The app keeps captured-screen geometry and the returned target together, with a separate refinement step for accessible UI elements.",
          "The architecture diagram describes the source workflow. It is not a recording of a live provider session or a measurement of response time."
        ]
      },
      {
        "eyebrow": "System design",
        "title": "Keep setup and runtime paths explicit.",
        "body": [
          "Local credentials and a remote backend are separate setup choices. Both implement the same desktop-facing interface, while provider-specific services remain outside the overlay code.",
          "The archived source and setup documentation preserve the application design without including personal API keys."
        ]
      }
    ],
    "figures": [
      {
        "src": "/projects/recovered/engineering-clicky.webp",
        "alt": "Nudge desktop interface checkpoint",
        "caption": "Archived desktop interface checkpoint collected under the Clicky name.",
        "fit": "contain"
      }
    ]
  },
  {
    "order": 16,
    "slug": "arxiv-expert",
    "title": "arXiv Expert",
    "discipline": "Software / AI Tools",
    "year": "2026",
    "excerpt": "I built a paper library where I can collect research and ask questions across selected papers.",
    "tags": [
      "Python",
      "Retrieval",
      "Research tooling",
      "Background jobs"
    ],
    "imageUrl": "/projects/recovered/arxiv-architecture.svg",
    "mediaAlt": "arXiv Expert architecture illustration",
    "mediaFit": "contain",
    "featured": false,
    "size": "standard",
    "overviewHeading": "The project",
    "overview": [
      "arXiv Expert tracks one official arXiv category per expert and builds a persistent library of papers. A browser chat supports analysis and experiment-design conversations over that saved context.",
      "Paper identity, indexing state, citations, and conversation history are stored explicitly. Focused papers can narrow a conversation without creating another independent copy of the library."
    ],
    "analysisHeading": "Design decisions",
    "analysis": [
      "The sync service uses a stored cursor, an overlap window, retryable states, and an expert-level lock. Missed background runs can be caught up without treating every paper as new.",
      "Chat routing starts from the saved library. A focused conversation limits retrieval to its selected papers unless the user explicitly broadens the scope. Web evidence is distinguished from saved-library evidence."
    ],
    "storySections": [
      {
        "eyebrow": "System design",
        "title": "Make the evidence boundary visible.",
        "body": [
          "The chat service validates that a conversation belongs to its expert, retains its messages, and keeps focused-paper selection separate from the global paper library.",
          "Stable citation identities connect an answer to its source. A manually imported paper can be reused by multiple conversations rather than uploaded again."
        ]
      },
      {
        "eyebrow": "System design",
        "title": "Treat ingestion as a resumable workflow.",
        "body": [
          "Pending and failed indexing jobs are revisited during synchronization. The cursor and overlap window separate collection progress from successful indexing.",
          "The repository contains local-fake tests for ingestion, persistence, routing, and the web interface. Live provider performance was not measured for this portfolio case study."
        ]
      }
    ],
    "figures": []
  }
];
