/**
 * Engineering Skills Explorer — Centralized Knowledge Base
 * Preserves every existing skill name in index.html without ratings or invented metrics.
 */
window.SKILLS_EXPLORER_DATA = {
  // ── 01. Programming & HDL ────────────────────────────────────────────────
  'Python 3': {
    category: 'Programming & HDL',
    tag: 'Scripting & AI',
    overview: 'High-level, dynamically typed programming language widely used for rapid prototyping, data processing, automation, and machine learning workflows.',
    learned: [
      'Core syntax, data structures (lists, dicts, sets, tuples), and modular functions.',
      'Working with scientific and ML libraries for preprocessing, analysis, and visualization.',
      'Writing automation scripts, REST API endpoints, and hardware control overlays.',
      'File handling, virtual environments, and structured debugging.'
    ],
    applications: [
      'Data analysis, Jupyter notebooks, and predictive maintenance pipelines.',
      'Machine learning and deep learning model training with TensorFlow and Scikit-Learn.',
      'Python-based host control interfaces for FPGA overlays such as PYNQ-Z2.',
      'Flask APIs and engineering workflow automation.'
    ],
    related: ['TensorFlow', 'Scikit-Learn', 'Tableau', 'Vitis HLS (C++)', 'Git & GitHub']
  },
  'C': {
    category: 'Programming & HDL',
    tag: 'Embedded Systems',
    overview: 'Procedural systems programming language offering deterministic execution and direct access to memory and hardware registers, making it the standard for microcontroller firmware.',
    learned: [
      'Pointers, arrays, bitwise operations, structs, and manual memory layout.',
      'Control flow, modular header/source organization, and compilation basics.',
      'Interacting with microcontroller peripherals (GPIO, timers, ADC, UART/SPI/I2C).',
      'Writing readable, resource-conscious embedded routines and test documentation.'
    ],
    applications: [
      'Bare-metal microcontroller firmware for sensor acquisition and actuator control.',
      'Low-level hardware drivers and communication protocol handlers.',
      'Resource-constrained IoT prototypes and industrial control nodes.',
      'Hardware-in-the-loop bring-up and debugging.'
    ],
    related: ['C++', 'Arduino IDE', 'Firmware Driver Development', 'USART / UART', 'SPI', 'I2C']
  },
  'C++': {
    category: 'Programming & HDL',
    tag: 'Systems & HLS',
    overview: 'Compiled language extending C with object-oriented and generic programming features, combining strong performance with clean hardware/software abstractions.',
    learned: [
      'Data types, references, pointers, functions, classes, and memory management.',
      'Template basics, STL containers, and performance-conscious coding patterns.',
      'Structuring algorithmic pipelines suitable for both software and hardware synthesis.',
      'Debugging logic errors and profiling computationally intensive routines.'
    ],
    applications: [
      'Performance-critical embedded systems and robotics control loops.',
      'Synthesizable C++ kernels in Vitis HLS for FPGA acceleration.',
      'Desktop simulation tools and sensor-processing firmware.',
      'Object-oriented microcontroller libraries in Arduino/ESP32 environments.'
    ],
    related: ['C', 'Vitis HLS (C++)', 'Vivado', 'Arduino IDE', 'FPGA Network-on-Chip (NoC)']
  },
  'Vitis HLS (C++)': {
    category: 'Programming & HDL',
    tag: 'High-Level Synthesis',
    overview: 'AMD Xilinx High-Level Synthesis tool that translates untimed C/C++ algorithms into synthesizable RTL (Verilog/VHDL) IP blocks targeting FPGA fabrics.',
    learned: [
      'Translating sequential C/C++ logic into parallel hardware architectures.',
      'Understanding loop pipelining, unrolling, latency, and throughput trade-offs.',
      'Interfacing synthesized IP cores via AXI4-Stream and control registers.',
      'Co-simulation verification between C testbenches and generated RTL.'
    ],
    applications: [
      'Accelerating real-time obstacle-detection and sensor-to-decision pipelines on PYNQ-Z2.',
      'Digital signal processing blocks and custom streaming accelerators.',
      'Rapid hardware-software co-design during hackathons and prototyping.',
      'Exporting reusable IP cores directly into Vivado block designs.'
    ],
    flow: ['C/C++ Algorithm', 'HLS Directives & Synthesis', 'AXI4-Stream RTL IP', 'Vivado Bitstream'],
    related: ['C++', 'Vivado', 'FPGA Network-on-Chip (NoC)', 'Timing Closure Optimization']
  },
  'HTML5': {
    category: 'Programming & HDL',
    tag: 'Web Structure',
    overview: 'Modern markup language defining the semantic structure, accessibility, and content hierarchy of web applications and interactive engineering portfolios.',
    learned: [
      'Semantic sectioning elements (header, nav, main, section, article, footer).',
      'Accessible forms, ARIA labels, keyboard navigation, and alt text practices.',
      'Embedding responsive SVGs, media, and external links safely.',
      'Clean DOM organization for maintainable CSS and JavaScript integration.'
    ],
    applications: [
      'Personal engineering portfolios and project documentation pages.',
      'Web-based monitoring dashboards and lightweight control interfaces.',
      'Form-driven user interfaces with native validation.',
      'Accessible, SEO-friendly static sites deployed without complex toolchains.'
    ],
    related: ['CSS3', 'Git & GitHub', 'Industrial IoT Telemetry']
  },
  'CSS3': {
    category: 'Programming & HDL',
    tag: 'UI & Layout',
    overview: 'Styling language responsible for responsive layout systems, visual hierarchy, themes, and smooth GPU-friendly transitions across desktop and mobile viewports.',
    learned: [
      'Flexbox, CSS Grid, custom properties (CSS variables), and fluid clamp() typography.',
      'Responsive media queries for desktop, tablet, and smartphone breakpoints.',
      'Transitions, keyframe animations, and prefers-reduced-motion accessibility.',
      'High-contrast dark/light theming and clean card component design.'
    ],
    applications: [
      'Dual desktop and mobile-first portfolio interfaces with theme switching.',
      'Clean dashboard cards, filter chips, and accessible modal panels.',
      'Cross-browser gradient typography and subtle micro-interactions.',
      'Performance-conscious UI styling for mid-range mobile devices.'
    ],
    related: ['HTML5', 'Tableau', 'Git & GitHub']
  },

  // ── 02. EDA CAD & Simulation ─────────────────────────────────────────────
  'Vivado': {
    category: 'EDA CAD & Simulation',
    tag: 'FPGA Toolchain',
    overview: 'AMD Xilinx design suite used to synthesize, simulate, implement, constrain, and generate bitstreams for Xilinx FPGA and Zynq SoC devices.',
    learned: [
      'End-to-end FPGA flow: IP integration, RTL synthesis, placement, and routing.',
      'Block design assembly connecting PS (ARM Cortex) and PL (FPGA fabric) via AXI.',
      'Static timing analysis, clock constraints (XDC), and setup/hold slack inspection.',
      'Bitstream generation and hardware deployment on Zynq-7000 (PYNQ-Z2).'
    ],
    applications: [
      'Implementing multi-core 2×2 Network-on-Chip architectures on PYNQ-Z2.',
      'Achieving timing closure for real-time sensor processing pipelines.',
      'Integrating HLS-generated accelerators with Python overlays.',
      'Verifying resource utilization (LUTs, FFs, BRAM, DSP slices).'
    ],
    flow: ['RTL / HLS IP', 'Synthesis', 'Place & Route', 'Timing Analysis', 'Bitstream'],
    related: ['Vitis HLS (C++)', 'FPGA Network-on-Chip (NoC)', 'Timing Closure Optimization']
  },
  'Cadence Virtuoso': {
    category: 'EDA CAD & Simulation',
    tag: 'Custom IC / VLSI',
    overview: 'Industry-standard electronic design automation environment for custom analog, mixed-signal, and transistor-level integrated circuit (IC) design.',
    learned: [
      'Transistor-level schematic capture using CMOS devices and standard libraries.',
      'Setting up DC, transient, and AC simulations to inspect circuit behavior.',
      'Fundamentals of cell layout, design rules, and parasitic awareness.',
      'Understanding power, performance, and area (PPA) trade-offs in IC design.'
    ],
    applications: [
      'Designing and studying CMOS logic gates and analog sub-blocks.',
      'Academic VLSI coursework and custom cell characterization.',
      'Pre-layout verification of transistor sizing and bias points.',
      'Foundational preparation for silicon tape-out workflows.'
    ],
    related: ['VLSI Cell Design', 'LTspice', 'Analog RF Systems']
  },
  'Altium Designer': {
    category: 'EDA CAD & Simulation',
    tag: 'Professional PCB CAD',
    overview: 'Comprehensive PCB design platform unifying schematic capture, multi-layer board layout, 3D mechanical verification, and design-rule checking.',
    learned: [
      'Hierarchical schematic capture and netlist connectivity management.',
      'Component placement strategies for clean signal flow and thermal balance.',
      'Trace routing, ground plane concepts, and Design Rule Checks (DRC).',
      'Preparing Gerber, drill, and BOM outputs for PCB fabrication.'
    ],
    applications: [
      'Professional multi-layer electronic product development.',
      'High-reliability embedded controller and sensor boards.',
      'Coordinating PCB stackups and impedance-controlled routing.',
      'Collaborating on manufacturable hardware prototypes.'
    ],
    related: ['KiCAD', 'EAGLE 7.6.2', 'PCB Stackup & Impedance Matching']
  },
  'KiCAD': {
    category: 'EDA CAD & Simulation',
    tag: 'Open-Source PCB',
    overview: 'Cross-platform open-source EDA suite for creating schematics, managing footprints and symbol libraries, laying out PCBs, and generating manufacturing files.',
    learned: [
      'Schematic entry, electrical rules check (ERC), and footprint assignment.',
      'Managing custom symbols, footprints, and 3D component models.',
      'Copper pour, trace width calculation, and two-/multi-layer routing basics.',
      'Exporting Gerber files, drill tables, and interactive bills of materials.'
    ],
    applications: [
      'Open-source hardware prototyping and student engineering boards.',
      'Sensor breakout modules and microcontroller carrier PCBs.',
      'Low-cost fabrication workflows with standard board houses.',
      'Version-controlled schematic and layout design with Git.'
    ],
    related: ['Altium Designer', 'EAGLE 7.6.2', 'PCB Stackup & Impedance Matching', 'Git & GitHub']
  },
  'EAGLE 7.6.2': {
    category: 'EDA CAD & Simulation',
    tag: 'PCB Prototyping',
    overview: 'Lightweight classic PCB CAD tool widely used in academic labs and maker ecosystems for straightforward schematic creation and board layout.',
    learned: [
      'Building schematics with standard component libraries and net labels.',
      'Forward/backward annotation between schematic and board editor.',
      'Manual routing, via placement, and basic design-rule verification.',
      'Generating fabrication outputs for rapid lab prototyping.'
    ],
    applications: [
      'Quick single- and double-sided PCB prototypes.',
      'Analog circuit carrier boards and educational lab modules.',
      'Retrofitting or inspecting legacy EAGLE 7.x reference designs.',
      'Learning core PCB layout conventions.'
    ],
    related: ['KiCAD', 'Altium Designer', 'LTspice']
  },
  'LTspice': {
    category: 'EDA CAD & Simulation',
    tag: 'SPICE Simulation',
    overview: 'High-performance analog circuit simulator from Analog Devices for verifying voltage, current, frequency response, and transient behavior before building hardware.',
    learned: [
      'Constructing schematic models for active and passive analog networks.',
      'Running transient, AC frequency sweep, and DC operating-point analyses.',
      'Inspecting waveforms, gain, bandwidth, phase margin, and distortion.',
      'Parameter sweeps and component tolerance exploration.'
    ],
    applications: [
      'Simulating and tuning 3-stage RF FM transmitter stages (pre-amp, oscillator, Class-C PA).',
      'Validating filters, amplifiers, biasing networks, and power supplies.',
      'Troubleshooting circuit behavior prior to breadboarding or PCB layout.',
      'Comparing theoretical hand calculations with SPICE waveforms.'
    ],
    related: ['Analog RF Systems', 'Cadence Virtuoso', 'PCB Stackup & Impedance Matching']
  },
  'COMSOL Multiphysics': {
    category: 'EDA CAD & Simulation',
    tag: 'Finite Element Analysis',
    overview: 'Finite element analysis (FEA) and multiphysics modeling platform used to simulate coupled physical phenomena such as structural, thermal, electrical, and acoustic fields.',
    learned: [
      'Defining 2D/3D geometries, material properties, and boundary conditions.',
      'Meshing fundamentals and balancing solver accuracy against compute time.',
      'Coupled-physics study concepts relevant to MEMS and NEMS microdevices.',
      'Post-processing field plots, stress distributions, and frequency responses.'
    ],
    applications: [
      'Modeling micro-electromechanical structures (MEMS) and sensor elements.',
      'Thermal and electrostatic distribution studies in electronic assemblies.',
      'Exploring coupled physical effects prior to lab fabrication.',
      'Academic research and engineering simulation reports.'
    ],
    related: ['VLSI Cell Design', 'Analog RF Systems', 'LTspice']
  },
  'OptiPerformer': {
    category: 'EDA CAD & Simulation',
    tag: 'Optical Simulation',
    overview: 'Optical system visualization and performance analysis viewer from Optiwave used to inspect simulated optical/photonic components, run parameter sweeps, and evaluate design trade-offs without modifying core project topologies.',
    learned: [
      'Reviewing optical component characteristics and signal performance metrics.',
      'Adjusting permitted design parameters to observe response variations.',
      'Evaluating attenuation, dispersion, and link-budget style performance indicators.',
      'Documenting comparative simulation outcomes clearly for engineering analysis.'
    ],
    applications: [
      'Inspecting and validating optical communication or photonic simulation models.',
      'Educational labs exploring fiber-optic and component-level parameter sweeps.',
      'Comparing multiple operating points cleanly during design reviews.',
      'Supporting coursework in optical and communication engineering.'
    ],
    related: ['Analog RF Systems', 'LTspice', 'COMSOL Multiphysics']
  },
  'Arduino IDE': {
    category: 'EDA CAD & Simulation',
    tag: 'MCU Prototyping',
    overview: 'Accessible embedded development environment for writing, compiling, and uploading C/C++ firmware to Arduino-compatible and ESP32 microcontrollers.',
    learned: [
      'Pin configuration, digital/analog GPIO interfacing, and PWM control.',
      'Integrating ultrasonic, temperature, vibration, and current sensors.',
      'Using Serial Monitor for debugging and protocol inspection (UART/I2C/SPI).',
      'Managing external libraries and ESP32 board packages.'
    ],
    applications: [
      'Rapid IoT telemetry prototypes with ESP32 and MQTT.',
      'Sensor validation rigs and actuator bring-up tests.',
      'Educational embedded firmware projects and hackathon demos.',
      'Quick verification of hardware modules before production porting.'
    ],
    related: ['C', 'C++', 'USART / UART', 'I2C', 'MQTT', 'Industrial IoT Telemetry']
  },

  // ── 03. Buses & Protocols ────────────────────────────────────────────────
  'USART / UART': {
    category: 'Buses & Protocols',
    tag: 'Async Serial',
    overview: 'Universal (Synchronous/)Asynchronous Receiver-Transmitter — a simple point-to-point serial protocol using dedicated TX and RX lines without a shared clock wire.',
    learned: [
      'Frame structure: start bit, data bits, optional parity bit, and stop bit(s).',
      'Matching baud rates between communicating devices for reliable sampling.',
      'Full-duplex TX/RX wiring conventions and voltage-level matching.',
      'Basic debugging using serial terminals and framing-error awareness.'
    ],
    applications: [
      'Serial communication between microcontrollers, GPS modules, and PCs.',
      'Bootloader flashing and runtime firmware debug logging.',
      'Interfacing Bluetooth/Wi-Fi bridges and industrial serial gateways.',
      'Simple board-to-board telemetry links.'
    ],
    flow: ['MCU TX', 'Start + 8b Data', 'Parity / Stop', 'RX Peripheral'],
    related: ['SPI', 'I2C', 'Arduino IDE', 'Firmware Driver Development']
  },
  'SPI': {
    category: 'Buses & Protocols',
    tag: 'Sync High-Speed Bus',
    overview: 'Serial Peripheral Interface — a fast, full-duplex synchronous bus using a shared clock (SCLK), MOSI, MISO, and per-device chip-select (CS) lines.',
    learned: [
      'Controller-peripheral topology with dedicated CS lines for device selection.',
      'Clock polarity and phase (CPOL/CPHA) mode matching.',
      'Simultaneous transmit/receive shift-register data exchange.',
      'Trade-offs between higher speed and extra pin count vs. I2C.'
    ],
    applications: [
      'High-speed sensors, accelerometers, ADCs, and DACs.',
      'SD cards, flash memory chips, and SPI display panels.',
      'LoRa radio transceivers and Ethernet controller modules.',
      'Short-distance board-level communication needing deterministic throughput.'
    ],
    flow: ['Controller', 'SCLK + CS + MOSI', 'Full-Duplex Shift', 'MISO Sensor/Flash'],
    related: ['I2C', 'USART / UART', 'LoRa', 'Firmware Driver Development']
  },
  'I2C': {
    category: 'Buses & Protocols',
    tag: '2-Wire Multi-Device Bus',
    overview: 'Inter-Integrated Circuit — a synchronous two-wire bus (SDA data, SCL clock) enabling one or more controllers to address many low-to-medium-speed peripherals.',
    learned: [
      'Open-drain line signaling requiring pull-up resistors on SDA and SCL.',
      '7-bit addressing, START/STOP conditions, ACK/NACK handshaking.',
      'Read/write register transactions across multiple shared devices.',
      'Bus capacitance, speed modes, and address-conflict checks.'
    ],
    applications: [
      'Connecting multiple board-level sensors (IMU, temp, pressure) with two pins.',
      'Real-time clocks (RTC), EEPROMs, and small OLED displays.',
      'Power-management ICs and system-health monitors.',
      'Compact embedded layouts where GPIO count is limited.'
    ],
    flow: ['Controller', 'START + 7-bit Addr', 'ACK + Reg Data', 'STOP (SDA/SCL)'],
    related: ['SPI', 'USART / UART', 'Arduino IDE', 'Firmware Driver Development']
  },
  'CAN Bus': {
    category: 'Buses & Protocols',
    tag: 'Differential Fieldbus',
    overview: 'Controller Area Network — a robust, multi-master differential two-wire bus designed for noise-immune, priority-arbitrated messaging in harsh environments.',
    learned: [
      'Differential signaling (CAN_H / CAN_L) and termination resistor basics.',
      'Message-ID-based priority arbitration without central bus controllers.',
      'Error detection, framing reliability, and broadcast node architecture.',
      'Differences between point-to-point buses and safety-oriented networks.'
    ],
    applications: [
      'Automotive ECUs, braking, powertrain, and sensor diagnostics.',
      'Industrial automation equipment and robotics subsystems.',
      'Battery management systems (BMS) and EV instrumentation.',
      'Longer wired runs in electrically noisy environments.'
    ],
    flow: ['ECU Node', 'ID Arbitration', 'CAN_H / CAN_L Diff', 'All Bus Nodes'],
    related: ['BACnet', 'MQTT', 'Industrial IoT Telemetry', 'Firmware Driver Development']
  },
  'NFC': {
    category: 'Buses & Protocols',
    tag: 'Short-Range RF',
    overview: 'Near Field Communication — an ultra-short-range (~few cm), inductively coupled wireless standard operating at 13.56 MHz for secure contactless exchange.',
    learned: [
      'Inductive coupling fundamentals between reader coils and passive tags.',
      'Passive vs. active communication modes and operating frequency.',
      'Tag data exchange concepts (NDEF-style records and identifiers).',
      'Proximity security benefits compared to longer-range wireless links.'
    ],
    applications: [
      'Contactless access control, smart cards, and ID badges.',
      'Asset tracking, equipment tagging, and tap-to-pair setup.',
      'Mobile payments and interactive smart posters.',
      'Short-range device provisioning in IoT deployments.'
    ],
    flow: ['NFC Reader (13.56 MHz)', 'Inductive Coupling', 'Passive Tag', 'ID / Data Reply'],
    related: ['LoRa', 'Analog RF Systems', 'Industrial IoT Telemetry']
  },
  'LoRa': {
    category: 'Buses & Protocols',
    tag: 'Long-Range LPWAN',
    overview: 'Long Range chirp spread-spectrum modulation technology enabling low-power wireless data transmission across kilometers for battery-operated IoT nodes.',
    learned: [
      'Chirp spread-spectrum concept trading data rate for range and link robustness.',
      'Core parameters: spreading factor, bandwidth, and power budget.',
      'Low-duty-cycle node-to-gateway topology fundamentals.',
      'Difference between physical-layer LoRa modulation and LoRaWAN networking.'
    ],
    applications: [
      'Agricultural soil/weather monitoring across wide outdoor fields.',
      'Remote industrial tank, utility, and environmental sensor nodes.',
      'Smart-city metering and battery-powered tracking devices.',
      'Rural telemetry where cellular or Wi-Fi coverage is impractical.'
    ],
    flow: ['Battery Sensor', 'CSS RF Chirp', 'LoRa Gateway', 'Cloud Broker'],
    related: ['MQTT', 'SPI', 'Analog RF Systems', 'Industrial IoT Telemetry']
  },
  'MQTT': {
    category: 'Buses & Protocols',
    tag: 'IoT Pub/Sub Messaging',
    overview: 'Message Queuing Telemetry Transport — a lightweight publish/subscribe protocol over TCP/IP designed for constrained devices and unreliable networks.',
    learned: [
      'Broker-based publish/subscribe decoupling between senders and receivers.',
      'Topic hierarchies, payload formatting (JSON), and QoS delivery levels (0, 1, 2).',
      'Keep-alive mechanisms and lightweight packet header efficiency.',
      'Streaming sensor telemetry from edge nodes to dashboards.'
    ],
    applications: [
      'IoT Smart Production Monitoring streaming vibration, thermal, and current data.',
      'Smart-home and building telemetry dashboards.',
      'Connecting ESP32 edge nodes to cloud analytics and Tableau views.',
      'Remote machine health alerting and predictive maintenance pipelines.'
    ],
    flow: ['ESP32 Publisher', 'Topic / QoS', 'MQTT Broker', 'Dashboard Subscriber'],
    related: ['Industrial IoT Telemetry', 'TCP/IP & OSPF Routing', 'AWS EC2 / S3', 'LoRa']
  },
  'BACnet': {
    category: 'Buses & Protocols',
    tag: 'Building Automation',
    overview: 'Building Automation and Control Network — an open, vendor-neutral standard allowing HVAC, lighting, energy meters, and supervisory controllers to interoperate.',
    learned: [
      'Object-oriented device modeling (analog/binary inputs, outputs, schedules).',
      'Client-server communication concepts across MS/TP and BACnet/IP.',
      'Interoperability goals in multi-vendor smart building infrastructure.',
      'Energy monitoring and control-point integration concepts.'
    ],
    applications: [
      'Commercial HVAC chillers, air handlers, and zone thermostats.',
      'Central building management systems (BMS) and facility dashboards.',
      'Smart lighting, occupancy control, and energy metering.',
      'Integrating field controllers with supervisory IT networks.'
    ],
    flow: ['HVAC / Sensor', 'BACnet Object', 'MS/TP or IP', 'BMS Controller'],
    related: ['CAN Bus', 'MQTT', 'TCP/IP & OSPF Routing', 'Industrial IoT Telemetry']
  },

  // ── 04. Cloud, AI & Analytics ────────────────────────────────────────────
  'AWS EC2 / S3': {
    category: 'Cloud, AI & Analytics',
    tag: 'Cloud Infrastructure',
    overview: 'Foundational Amazon Web Services building blocks: EC2 for elastic virtual compute instances and S3 for durable, scalable object storage.',
    learned: [
      'Core cloud computing concepts (compute, storage, IAM, and security groups).',
      'Launching and accessing virtual machine instances (EC2).',
      'Organizing datasets, static assets, and logs inside S3 buckets.',
      'Cost awareness, basic cloud architecture, and AWS Educate foundations.'
    ],
    applications: [
      'Hosting web backends, APIs, and IoT data-ingestion services.',
      'Storing raw sensor logs, training datasets, and project backups.',
      'Deploying containerized applications in cloud environments.',
      'Supporting scalable analytics and ML experimentation.'
    ],
    related: ['Google Cloud (GCP)', 'Docker', 'MQTT', 'Industrial IoT Telemetry']
  },
  'Google Cloud (GCP)': {
    category: 'Cloud, AI & Analytics',
    tag: 'Cloud Platform',
    overview: 'Suite of cloud computing services offering compute, storage, serverless execution, and data/AI tools running on Google infrastructure.',
    learned: [
      'Core cloud resource hierarchy, projects, and basic IAM concepts.',
      'Overview of virtual machines, serverless computing, and managed storage.',
      'Data engineering concepts for ingesting and transforming structured data.',
      'Deploying and testing lightweight cloud-backed applications.'
    ],
    applications: [
      'Cloud-hosted student projects and serverless webhook handlers.',
      'Data storage and preprocessing for analytics workloads.',
      'Learning multi-cloud infrastructure patterns alongside AWS.',
      'Collaborative notebook and ML prototyping.'
    ],
    related: ['AWS EC2 / S3', 'Docker', 'Python 3', 'TensorFlow']
  },
  'Docker': {
    category: 'Cloud, AI & Analytics',
    tag: 'Containerization',
    overview: 'Container platform that packages applications together with their exact runtime dependencies so they execute reliably across different machines.',
    learned: [
      'Difference between lightweight containers and full virtual machines.',
      'Reading and writing basic Dockerfiles and building reusable images.',
      'Running isolated containers with port mapping and environment variables.',
      'Reproducible local-to-cloud deployment workflow fundamentals.'
    ],
    applications: [
      'Packaging Python/Flask APIs with consistent ML library versions.',
      'Running isolated MQTT brokers or databases during local testing.',
      'Simplifying team handoff without "works on my machine" issues.',
      'Streamlining deployment pipelines to cloud servers.'
    ],
    related: ['AWS EC2 / S3', 'Google Cloud (GCP)', 'Git & GitHub', 'Python 3']
  },
  'Git & GitHub': {
    category: 'Cloud, AI & Analytics',
    tag: 'Version Control',
    overview: 'Distributed version-control system (Git) paired with a collaborative hosting platform (GitHub) for tracking code history, branching, and deploying static sites.',
    learned: [
      'Core workflow: init, status, add, commit, push, pull, and cloning repos.',
      'Branching, merging, resolving basic conflicts, and clean commit messages.',
      'Publishing portfolios and static documentation with GitHub / Vercel.',
      'Managing .gitignore files and organizing open-source READMEs.'
    ],
    applications: [
      'Source control for firmware, FPGA HLS code, Python notebooks, and web UI.',
      'Deploying this portfolio automatically via Git-integrated hosting.',
      'Showcasing reproducible engineering projects to recruiters.',
      'Team collaboration during hackathons and academic capstones.'
    ],
    related: ['Docker', 'HTML5', 'CSS3', 'Python 3']
  },
  'TensorFlow': {
    category: 'Cloud, AI & Analytics',
    tag: 'Deep Learning',
    overview: 'Open-source machine learning framework for building, training, evaluating, and deploying neural networks across CPUs, GPUs, and edge targets.',
    learned: [
      'Building 1D CNN and hybrid neural architectures using Keras layers.',
      'Model compilation, loss functions, optimizers, and training/validation curves.',
      'Hyperparameter tuning concepts (e.g., Keras Tuner, Bayesian search).',
      'Evaluating multi-class classification outputs for biomedical and time-series data.'
    ],
    applications: [
      'Low-Power VLSI ECG Res-ViT Arrhythmia Detection (NSR, ARR, CHF classification).',
      '1D CNN anomaly detection concepts for industrial vibration telemetry.',
      'Exploring quantization-aware workflows for future edge hardware.',
      'Serving trained inference models via lightweight Flask endpoints.'
    ],
    related: ['Python 3', 'Scikit-Learn', 'Industrial IoT Telemetry', 'Tableau']
  },
  'Scikit-Learn': {
    category: 'Cloud, AI & Analytics',
    tag: 'Classical ML',
    overview: 'Python machine learning library providing clean, consistent tools for data preprocessing, classical algorithms, cross-validation, and evaluation metrics.',
    learned: [
      'Train/test splitting, Stratified K-Fold cross-validation, and scaling.',
      'Supervised classification and regression pipeline fundamentals.',
      'Evaluating models with accuracy, precision, recall, F1-score, and ROC-AUC.',
      'Preventing data leakage through structured preprocessing workflows.'
    ],
    applications: [
      'Preprocessing and validating 128 Hz ECG datasets in multi-class pipelines.',
      'Baseline modeling before escalating to deep learning architectures.',
      'Feature evaluation and confusion-matrix diagnostics.',
      'Rapid experimentation inside Jupyter notebooks.'
    ],
    related: ['Python 3', 'TensorFlow', 'Tableau']
  },
  'Tableau': {
    category: 'Cloud, AI & Analytics',
    tag: 'Data Visualization',
    overview: 'Visual analytics platform used to transform structured datasets and telemetry logs into interactive, decision-ready dashboards and charts.',
    learned: [
      'Connecting structured CSV/telemetry datasets and shaping fields.',
      'Designing readable bar, line, trend, and KPI summary visuals.',
      'Using filters and interactive views to surface abnormal patterns.',
      'Communicating technical findings clearly to non-technical stakeholders.'
    ],
    applications: [
      'Smart Production Monitoring dashboards highlighting vibration/thermal trends.',
      'Data analytics job simulation reporting and exploratory insights.',
      'Summarizing equipment health and downtime indicators.',
      'Presenting engineering test results cleanly.'
    ],
    related: ['Python 3', 'Scikit-Learn', 'Industrial IoT Telemetry', 'MQTT']
  },
  'Cisco Packet Tracer': {
    category: 'Cloud, AI & Analytics',
    tag: 'Network Simulation',
    overview: 'Interactive network simulation tool from Cisco Networking Academy for designing, configuring, and troubleshooting virtual network topologies.',
    learned: [
      'Building LAN/WAN topologies using routers, switches, and end devices.',
      'IPv4 addressing, subnetting concepts, and interface configuration.',
      'Tracing packet movement across OSI/TCP-IP layers in simulation mode.',
      'Verifying connectivity using ping, traceroute, and basic routing tests.'
    ],
    applications: [
      'Practicing router and switch configuration without physical lab racks.',
      'Visualizing TCP/IP addressing and OSPF shortest-path routing behavior.',
      'Troubleshooting simulated connectivity and gateway misconfigurations.',
      'Foundational training in Cisco Networking Academy.'
    ],
    related: ['TCP/IP & OSPF Routing', 'MQTT', 'BACnet']
  },

  // ── 05. Engineering Domains & Core Concepts ──────────────────────────────
  'FPGA Network-on-Chip (NoC)': {
    category: 'Engineering Domains & Core Concepts',
    tag: 'On-Chip Architecture',
    overview: 'Programmable logic (FPGA: LUTs, flip-flops, BRAM, routing) combined with a packet-switched Network-on-Chip (routers, links, arbitration) to move data concurrently between processing cores.',
    learned: [
      'Programmable logic fundamentals: LUTs, registers, clocking, and RTL synthesis.',
      '2×2 mesh NoC topology, router arbitration, and adaptive QoS packet priority.',
      'Hardware sensor-to-decision pipelining with filtering and classification cores.',
      'Comparing point-to-point wiring against scalable packet-switched interconnects.'
    ],
    applications: [
      'Real-Time Collision Avoidance 4-core NoC on PYNQ-Z2 hardware.',
      'Sub-millisecond safety classification (SAFE, CAUTION, EMERGENCY STOP).',
      'Hardware accelerators requiring concurrent multi-core data exchange.',
      'Scalable SoC research prototypes.'
    ],
    flow: ['Node (0,0) Rx', 'Node (0,1) Filter', 'Node (1,0) Classify', 'Node (1,1) QoS Actuate'],
    related: ['Vitis HLS (C++)', 'Vivado', 'Timing Closure Optimization', 'Firmware Driver Development']
  },
  'PCB Stackup & Impedance Matching': {
    category: 'Engineering Domains & Core Concepts',
    tag: 'Signal Integrity',
    overview: 'Engineering discipline of arranging copper signal layers, reference ground/power planes, and dielectric substrates to control trace impedance and preserve high-speed signal quality.',
    learned: [
      'Layer stackup planning (signal/ground/power pairing) to minimize return paths.',
      'Role of dielectric constant, trace width, and height in characteristic impedance.',
      'Controlling reflections, crosstalk, and EMI through proper termination.',
      'Practical routing awareness between Altium Designer, KiCAD, and RF design.'
    ],
    applications: [
      'High-speed digital interfaces and controlled-impedance microstrip/stripline routes.',
      'RF feedlines matched cleanly to 50-ohm antenna ports.',
      'Noise-sensitive mixed-signal embedded carrier boards.',
      'Reliable manufacturing-ready multi-layer PCB layouts.'
    ],
    related: ['Altium Designer', 'KiCAD', 'EAGLE 7.6.2', 'Analog RF Systems']
  },
  'VLSI Cell Design': {
    category: 'Engineering Domains & Core Concepts',
    tag: 'CMOS & ASIC',
    overview: 'Transistor-level design and characterization of reusable CMOS standard cells balancing power consumption, switching speed (performance), and silicon area (PPA).',
    learned: [
      'CMOS pull-up/pull-down network construction and logic-gate sizing.',
      'Dynamic vs. static power dissipation fundamentals.',
      'Understanding propagation delay, load capacitance, and fan-out.',
      'Connecting schematic behavior to physical layout constraints.'
    ],
    applications: [
      'Foundational digital standard-cell libraries for ASIC and SoC flows.',
      'Low-power biomedical and edge-AI silicon architecture studies.',
      'Coursework labs in Cadence Virtuoso and VLSI design.',
      'Evaluating power-area trade-offs for hardware accelerators.'
    ],
    related: ['Cadence Virtuoso', 'Timing Closure Optimization', 'COMSOL Multiphysics']
  },
  'Industrial IoT Telemetry': {
    category: 'Engineering Domains & Core Concepts',
    tag: 'Industry 4.0',
    overview: 'End-to-end collection, transport, and visualization of live physical measurements (vibration, temperature, electrical current) from industrial machines for health monitoring.',
    learned: [
      'Edge sensor sampling, signal conditioning, and microcontroller data acquisition.',
      'Reliable publish-subscribe streaming using MQTT brokers.',
      'Time-series dashboarding to surface abnormal operating trends.',
      'Linking hardware telemetry to anomaly detection concepts.'
    ],
    applications: [
      'Smart Production Monitoring & Predictive Maintenance systems.',
      'Detecting bearing wear, thermal drift, and unusual load spikes.',
      'Remote asset monitoring across distributed facilities.',
      'Data pipelines feeding analytics notebooks and Tableau dashboards.'
    ],
    flow: ['Industrial Sensors', 'ESP32 Edge MCU', 'MQTT Telemetry', 'Analytics & Dashboard'],
    related: ['MQTT', 'Arduino IDE', 'LoRa', 'Tableau', 'AWS EC2 / S3']
  },
  'TCP/IP & OSPF Routing': {
    category: 'Engineering Domains & Core Concepts',
    tag: 'Networking Core',
    overview: 'Core internet protocol suite (TCP/IP) paired with Open Shortest Path First (OSPF), a link-state interior routing protocol that computes shortest paths dynamically.',
    learned: [
      'Layered networking model (physical, data link, IP, transport, application).',
      'IP addressing, subnetting, default gateways, and routing-table lookups.',
      'Link-state advertisement concepts and shortest-path-first (Dijkstra) routing.',
      'Testing end-to-end paths and convergence behavior in simulators.'
    ],
    applications: [
      'Enterprise LAN/WAN design and campus network simulations.',
      'Transport layer foundation supporting MQTT and BACnet/IP traffic.',
      'Diagnosing routing loops, subnet mismatches, and gateway issues.',
      'Foundational preparation for cloud and IoT networking.'
    ],
    related: ['Cisco Packet Tracer', 'MQTT', 'BACnet', 'AWS EC2 / S3']
  },
  'Analog RF Systems': {
    category: 'Engineering Domains & Core Concepts',
    tag: 'Radio Frequency',
    overview: 'Design and analysis of continuous-time radio-frequency chains covering signal amplification, carrier oscillation, modulation, filtering, and antenna coupling.',
    learned: [
      'Preamplification (Class A), LC tank oscillation, and RF power amplification (Class C).',
      'Frequency Modulation (FM) fundamentals and carrier stability considerations.',
      'Impedance matching and low-pass filtering for harmonic suppression.',
      'Validating RF stage behavior with transient and AC simulations in LTspice.'
    ],
    applications: [
      '3-Stage Long-Range FM Transmitter (88–108 MHz VHF design).',
      'Short-range wireless telemetry and contactless NFC coupling.',
      'Sub-GHz IoT radio front-ends such as LoRa nodes.',
      'Analog signal integrity and antenna interfacing.'
    ],
    flow: ['Audio Pre-Amp', 'RF Oscillator', 'Class-C Power Amp', 'Impedance Match & Antenna'],
    related: ['LTspice', 'PCB Stackup & Impedance Matching', 'NFC', 'LoRa']
  },
  'Firmware Driver Development': {
    category: 'Engineering Domains & Core Concepts',
    tag: 'Low-Level Control',
    overview: 'Writing structured software layers that configure hardware registers, initialize peripherals, handle interrupts, and expose clean APIs to application firmware.',
    learned: [
      'Peripheral initialization sequences for GPIO, timers, ADC, and serial buses.',
      'Hardware register bit manipulation using clean C masks and abstractions.',
      'Polling vs. interrupt-driven communication trade-offs.',
      'Documenting pinouts, timing assumptions, and test handover procedures.'
    ],
    applications: [
      'Microcontroller IoT prototypes developed during embedded training.',
      'Reusable sensor drivers for ultrasonic, thermal, and vibration devices.',
      'Deterministic actuator control loops on resource-limited MCUs.',
      'Bridging bare-metal hardware with higher-level telemetry tasks.'
    ],
    related: ['C', 'C++', 'USART / UART', 'SPI', 'I2C', 'Arduino IDE']
  },
  'Timing Closure Optimization': {
    category: 'Engineering Domains & Core Concepts',
    tag: 'FPGA / VLSI Timing',
    overview: 'Iterative digital design process ensuring every flip-flop path satisfies setup and hold timing constraints at the target clock frequency with positive slack.',
    learned: [
      'Setup time, hold time, clock skew, and critical-path delay fundamentals.',
      'Specifying clock constraints and interpreting static timing reports in Vivado.',
      'Reducing combinational depth through pipelining and logic restructuring.',
      'Verifying zero failing setup/hold endpoints before bitstream generation.'
    ],
    applications: [
      'Closing 100 MHz timing on the PYNQ-Z2 Collision Avoidance NoC design.',
      'Preventing metastability and glitches in high-speed FPGA pipelines.',
      'Balancing throughput, latency, and clock frequency targets.',
      'Preparing reliable digital hardware for silicon or FPGA deployment.'
    ],
    related: ['Vivado', 'Vitis HLS (C++)', 'FPGA Network-on-Chip (NoC)', 'VLSI Cell Design']
  }
};
