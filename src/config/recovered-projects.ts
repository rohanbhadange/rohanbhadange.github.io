import type { Project } from "./portfolio";
export const recoveredProjects: Project[] = [
  {
    "order": 8,
    "slug": "rtx-drone-integration",
    "title": "RTX AVC Drone Integration",
    "discipline": "Robotics / Mechanical Integration",
    "year": "2026",
    "excerpt": "Mechanical packaging and subsystem integration for a university autonomous-vehicle competition platform, from full-aircraft CAD to a current prop-guard prototype.",
    "tags": ["SolidWorks", "UAV", "Mechanical packaging", "Design iteration"],
    "imageUrl": "/projects/flagships/rtx-platform-r31.webp",
    "mediaFullUrl": "/projects/flagships/originals/rtx-platform-r31.webp",
    "mediaAlt": "Isometric CAD view of the RTX AVC quadrotor platform with propeller guards and integrated subsystems",
    "mediaCaption": "R3.1 full-platform reference assembly. Platform context; individual components have separate ownership and revision histories.",
    "mediaFit": "contain",
    "featured": true,
    "featuredRank": 1,
    "statusSummary": "R3.1 is the retained full-platform reference. Mechanical packaging iterations and a raised-rim guard are CAD work in progress; physical validation and flight qualification are not established.",
    "size": "standard",
    "overviewHeading": "Mechanical work in a team platform",
    "overview": [
      "I work on mechanical packaging and custom hardware interfaces. R3.1 is a team-platform reference; custom arm geometry and the current guard interface are separate design work with their own checkpoints.",
      "Manufacturer models and electronics show fit context. They are not presented as components I designed."
    ],
    "analysisHeading": "Current state",
    "analysis": [
      "Saved assembly exports make packaging and module interfaces inspectable across retained design checkpoints. The current guard remains a geometry prototype, not a tested flight part.",
      "Physical retention, full-aircraft mass and center of gravity, thermal behavior, vibration, wiring access, and flight qualification remain open."
    ],
    "storySections": [
      {
        "id": "platform-integration",
        "eyebrow": "Platform integration",
        "title": "A full assembly makes packaging tradeoffs visible.",
        "body": [
          "The quadrotor assembly anchors component work in the real frame, arm, and guard envelope. A standalone carrier candidate shows a mechanical support structure at component scale.",
          "These images document CAD integration. They do not establish completed aircraft packaging or flight performance."
        ],
        "figures": [
          { "src": "/projects/flagships/rtx-platform-readable-structure.webp", "alt": "Readable structural CAD export of the full RTX AVC quadrotor", "caption": "R3.1 platform assembly: frame, arms, landing structure, and guards provide team-system context.", "fit": "contain" },
          { "src": "/projects/flagships/rtx-carrier-c162.webp", "fullSrc": "/projects/flagships/originals/rtx-carrier-c162.webp", "alt": "Standalone CAD view of the RTX mechanical carrier candidate with mounting posts and crossmembers", "caption": "C162 carrier candidate: mechanical support structure shown apart from the aircraft assembly.", "fit": "contain" }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "mechanical-detail",
        "eyebrow": "Mechanical detail",
        "title": "Design the interfaces people need to reach.",
        "body": [
          "The sensor service mount is a small but consequential interface: the model exposes the attachment geometry and how the sensor sits relative to the structure.",
          "My custom arm geometry is part of the mechanical work. Retained exports help explain component placement and evolving packaging without presenting one isolated view as a finished aircraft."
        ],
        "figures": [
          { "src": "/projects/flagships/rtx-sensor-mount-c222.webp", "fullSrc": "/projects/flagships/originals/rtx-sensor-mount-c222.webp", "alt": "Detailed CAD view of a D455 sensor service mount and its attachment features", "caption": "C222 service-mount detail: mechanical interface study in CAD.", "fit": "contain" },
          { "src": "/projects/flagships/rtx-custom-arm-r36.webp", "fullSrc": "/projects/flagships/originals/rtx-custom-arm-r36.webp", "alt": "Custom curved arm geometry from the RTX AVC mechanical design study", "caption": "R36 arm geometry study: custom CAD shape, without structural or flight validation implied.", "fit": "contain" }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "guard-iteration",
        "eyebrow": "Current prototype: CAD",
        "title": "A raised-rim guard is still a design study.",
        "body": [
          "The current guard model has a relieved central rim with end webs and spoke braces. Its retained CAD checkpoints make the geometry inspectable while the interface remains provisional.",
          "No slicer-ready STL or physical test is established. Propeller motion and clearance, print orientation, fasteners, interference, coverage interpretation, and impact or fatigue behavior remain open."
        ],
        "figures": [
          { "src": "/projects/flagships/rtx-guard-prototype.webp", "fullSrc": "/projects/flagships/originals/rtx-guard-prototype.webp", "alt": "Isometric CAD export of the current raised-rim propeller guard prototype", "caption": "Stage 2 raised-rim guard: geometry-only export; not print-qualified.", "fit": "contain" },
          { "src": "/projects/flagships/rtx-guard-earlier-r34.webp", "fullSrc": "/projects/flagships/originals/rtx-guard-earlier-r34.webp", "alt": "Earlier segmented propeller guard candidate in CAD", "caption": "Earlier R34 segmented-guard candidate: preserved design-history CAD, not a tested flight configuration.", "fit": "contain" },
          { "src": "/projects/flagships/rtx-guard-layout-d40.webp", "alt": "Plan view schematic of the nominal four-arm guard layout and static rotor envelopes", "caption": "D40 nominal plan: static geometry concept only; no physical blade, sensor, wire, load, or safety validation shown.", "fit": "contain" }
        ],
        "figureLayout": "gallery",
        "technicalDetails": [
          { "label": "Current checkpoint", "value": "Stage 2 CAD prototype" },
          { "label": "Physical validation", "value": "Not established" }
        ]
      }
    ],
    "figures": []
  },
  {
    "order": 9,
    "slug": "gripper-linkage-development",
    "title": "Gripper Linkage Development",
    "discipline": "Mechanism Design / CAD Verification",
    "year": "2026",
    "excerpt": "A servo-to-carriage linkage developed from measured interfaces, then checked through native geometry, exports, and motion sweeps.",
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
    "excerpt": "Mechanical development for an in-space additive-manufacturing experiment: motion-system architecture, enclosure structure, interfaces, and thermal/structural analysis.",
    "tags": ["SolidWorks", "Motion systems", "Enclosure design", "ANSYS"],
    "imageUrl": "/projects/flagships/isame-motion-xy-2026-10.webp",
    "mediaAlt": "CAD assembly of ISAME X-Y motion rails, motors, lead screws, and central build hardware",
    "mediaCaption": "Motion-system design-review CAD: one view of the wider printer assembly.",
    "mediaFit": "contain",
    "featured": true,
    "featuredRank": 2,
    "statusSummary": "Mechanical design and analysis are in development. Available evidence shows CAD and simulation; flight qualification and physical validation are not established.",
    "size": "standard",
    "overviewHeading": "A printer designed for a constrained environment",
    "overview": [
      "ISAME is a team effort developing an additive-manufacturing experiment for the International Space Station. My mechanical work centers on motion systems and enclosure design, including structural interfaces and mounting details.",
      "The figures show review-stage CAD and analysis. They do not establish flight qualification, launch, or physical validation."
    ],
    "analysisHeading": "Mechanical integration and analysis",
    "analysis": [
      "The design reviews connect rails, lead screws, motors, support plates, and enclosure framing into a packaged machine. Separate ANSYS images document thermal and static-structural studies.",
      "The review materials do not by themselves establish solver inputs, requirements compliance, hardware performance, or flight qualification."
    ],
    "storySections": [
      {
        "id": "motion-systems",
        "eyebrow": "Motion systems: October design review",
        "title": "Rails, screws, motors, and the moving stage share one package.",
        "body": [
          "This design-review view brings the X-Y motion hardware into one assembly: linear rails, lead screws, motor interfaces, and central moving hardware. The companion Z-axis view makes the vertical-stage interfaces easier to inspect.",
          "My work focuses on how these motion systems fit the supporting structure and enclosure; these review images are design artifacts, not proof of tested travel or positioning accuracy."
        ],
        "figures": [
          { "src": "/projects/flagships/isame-motion-xy-2026-10.webp", "alt": "Isometric CAD of the ISAME X-Y stage with two rails, lead screws, motors, and central carriage", "caption": "X-Y assembly: design-review CAD shows the paired drive and support layout.", "fit": "contain" },
          { "src": "/projects/flagships/isame-motion-z-2026-10.webp", "fullSrc": "/projects/flagships/originals/isame-motion-z-2026-10.webp", "alt": "Orthographic CAD view of the ISAME Z motion-stage assembly", "caption": "Z-axis assembly: orthographic view exposes the stage and component interfaces.", "fit": "contain" }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "enclosure-structure",
        "eyebrow": "Enclosure: October design review",
        "title": "Structure and enclosure geometry evolve together.",
        "body": [
          "The enclosure review shows the framing and base as a mechanical system around the internal hardware. A second assembly view captures the sheet/plate and corner-mount architecture from a different revision context.",
          "These are design-review CAD images. They communicate packaging intent and interfaces, not a completed manufactured enclosure."
        ],
        "figures": [
          { "src": "/projects/flagships/isame-enclosure-frame-2026-10.webp", "fullSrc": "/projects/flagships/originals/isame-enclosure-frame-2026-10.webp", "alt": "Isometric CAD of the ISAME enclosure frame and base plate", "caption": "Enclosure frame study: structural extrusion and base-plate arrangement.", "fit": "contain" },
          { "src": "/projects/flagships/isame-enclosure-plates-2026-10.webp", "alt": "CAD enclosure and plate assembly with side panels, top bracing, and corner interfaces", "caption": "Enclosure and plate revision: mounting and panel geometry in assembly context.", "fit": "contain" },
          { "src": "/projects/flagships/isame-baseplate-exploded-2026-10.webp", "alt": "Exploded CAD view of layered ISAME base plates and support rails", "caption": "Base-plate stack: separated CAD components expose the layered support interfaces.", "fit": "contain" }
        ],
        "figureLayout": "gallery"
      },
      {
        "id": "analysis-evidence",
        "eyebrow": "Engineering analysis: team evidence",
        "title": "Simulation plots are evidence of analysis, not hardware qualification.",
        "body": [
          "The thermal pair shows ANSYS steady-state temperature results for two heat-bed configurations. The displayed maxima differ slightly, but the retained evidence does not establish a controlled comparative setup or a validated thermal conclusion.",
          "A separate static-structural enclosure plot shows a deformation result from an April study. Solver setup and boundary-condition details should accompany any deeper interpretation."
        ],
        "figures": [
          { "src": "/projects/flagships/isame-thermal-no-insulator-2026-11.webp", "alt": "ANSYS steady-state thermal result for the ISAME heat bed without insulation", "caption": "Heat bed without insulation: ANSYS steady-state result, 13 Nov 2026; displayed maximum 353.66 deg C.", "fit": "contain" },
          { "src": "/projects/flagships/isame-thermal-insulator-2026-11.webp", "alt": "ANSYS steady-state thermal result for the ISAME heat bed with insulation", "caption": "Heat bed with insulation: ANSYS steady-state result, 13 Nov 2026; displayed maximum 358.87 deg C. Comparison conditions are not established here.", "fit": "contain" },
          { "src": "/projects/flagships/isame-enclosure-structural-static-2026-04.webp", "alt": "ANSYS static-structural total-deformation result on an ISAME enclosure component", "caption": "Enclosure static-structural result: 28 Apr 2026, displayed maximum deformation 0.000084931 m; setup details not shown.", "fit": "contain" }
        ],
        "figureLayout": "gallery",
        "technicalDetails": [
          { "label": "Thermal studies", "value": "ANSYS steady-state results: 13 Nov 2026" },
          { "label": "Structural study", "value": "ANSYS static structural: 28 Apr 2026" },
          { "label": "Validation status", "value": "Simulation evidence only" }
        ]
      },
      {
        "id": "integration-details",
        "eyebrow": "Integration details",
        "title": "Lighting and camera mounts support the mechanical system.",
        "body": [
          "Lighting placement shows how another subsystem is packaged around the printer volume. Camera integration is one supporting mechanical interface among the broader motion and enclosure work.",
          "Neither view establishes complete optical coverage or clearance across the full motion envelope."
        ],
        "figures": [
          { "src": "/projects/flagships/isame-lighting-layout-2026-10.webp", "alt": "ISAME enclosure CAD showing four proposed lighting positions and the print bed", "caption": "Lighting layout concept: review CAD, with illumination directions shown schematically.", "fit": "contain" },
          { "src": "/projects/recovered/isame-corner-bracket.webp", "alt": "CAD rendering of an ISAME camera corner bracket", "caption": "Camera corner mount: one supporting integration detail, not the scope of the project.", "fit": "contain" }
        ],
        "figureLayout": "gallery"
      }
    ],
    "figures": []
  },
  {
    "order": 11,
    "slug": "pegda-tooling-and-diffusion",
    "title": "PEGDA Tooling and Diffusion",
    "discipline": "Microfluidics / Tooling / Numerical Modeling",
    "year": "2026",
    "excerpt": "A parameterized casting and assay fixture paired with a reproducible planar diffusion model and retained numerical checks.",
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
    "excerpt": "A dual-disk cycloidal reducer study connecting equation-driven profiles, bearing and shaft interfaces, native CAD, and numerical clearance.",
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
    "excerpt": "A deterministic ball-on-plate simulator that makes tracking, estimation, actuation limits, and coordinated corner motion visible.",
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
    "excerpt": "A free-free plate model compared with impact-test data through mode shapes, frequency-response processing, and a signed nine-point MAC.",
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
    "excerpt": "A Windows companion that connects push-to-talk, screen context, spoken responses, and a cursor buddy.",
    "tags": [
      "C#",
      "WPF",
      "Voice interfaces",
      "Desktop software"
    ],
    "imageUrl": "/projects/recovered/nudge-architecture.svg",
    "mediaAlt": "Nudge Desktop Companion architecture illustration",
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
    "excerpt": "A persistent paper library and research assistant with incremental ingestion, scoped retrieval, and named conversations.",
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
