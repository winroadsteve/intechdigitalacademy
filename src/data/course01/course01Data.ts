import type { CourseModuleData } from '../../types/academy';
import { MODULE_1_SET_A, MODULE_1_SET_B } from './module1Questions';

export const COURSE_01_INFO = {
  code: 'Track 01 · Computers',
  title: 'Computers & Digital Foundations',
  subtitle:
    'Standalone beginner-friendly course covering computer hardware, IPO cycle, input/output devices, memory units, file systems, safe sign-ins, internet tools, plus 16 interactive Computer Basics steps and 100 exam questions.',
  totalModules: 1,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 100,
};

export const COURSE_01_MODULES: CourseModuleData[] = [
  {
    id: 'course01-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 6,
    title: 'Basics of Computer & Digital Foundations',
    subtitle: 'Architecture, characteristics, I/O interaction, storage hierarchy, memory units & basic software tools.',
    learningObjectives: [
      'Define computer and explain the Input -> Process -> Output -> Storage cycle.',
      'State the key characteristics of a computer (speed, accuracy, diligence, versatility, storage, automation).',
      'Identify the basic components of a computer system (CPU, ALU, CU, Memory, Motherboard, Buses).',
      'Use and connect various input-output devices safely via standard ports and connectors.',
      'Explain computer storage and memory (Primary RAM/ROM/Cache vs Secondary HDD/SSD/Optical/USB).',
      'Define bits, bytes, and units of measure for computer memory and storage (KB, MB, GB, TB).',
      'Describe essential computer software tools and internet basics used for official and personal work.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Learning Objectives',
        body: [
          'This standalone starter track builds a solid mental model of how personal computers work from power-on to daily productivity. Launch the built-in 16-Step Computer Basics track anytime right alongside these pages.',
        ],
      },
      {
        code: '1.2',
        title: 'Introduction & The IPO Cycle',
        body: [
          'Derived from the Latin word "computare" (to calculate or count), a computer is a programmable electronic machine that accepts raw data as input, processes it according to stored instructions, produces meaningful information as output, and preserves results for future reuse.',
          'Every task you perform—from typing an official memo to browsing the web—follows the IPO (Input -> Process -> Output) cycle backed by Storage.',
        ],
      },
      {
        code: '1.3',
        title: 'Hardware vs Software & CPU Architecture',
        body: [
          'A complete computer system combines Hardware (physical electronic and mechanical parts you can touch) with Software (instructions and programs that tell hardware what to do).',
          'At the center of hardware sits the Central Processing Unit (CPU)—composed of the Arithmetic Logic Unit (ALU) for math and comparisons, the Control Unit (CU) for directing instruction flow, and high-speed Registers—mounted on the Motherboard.',
        ],
        bullets: [
          'Data vs. Information: Data represents raw, unorganized facts; Information is processed, structured data ready for decisions.',
          'Hardware Components: System unit, motherboard, CPU, RAM, power supply (SMPS), and peripheral devices.',
          'Software Layers: System software (Operating System, device drivers) and Application software (office suites, browsers).',
        ],
      },
      {
        code: '1.3.1',
        title: 'Characteristics of Computer',
        body: [
          'Computers outperform manual calculation across six core operational traits—while remembering the principle of GIGO (Garbage In, Garbage Out): a computer only executes what humans instruct it to do.',
        ],
        bullets: [
          'Speed: Executes millions to billions of instructions per second (MIPS / GHz).',
          'Accuracy: Produces consistently exact results when fed accurate input and bug-free instructions.',
          'Diligence: Works continuously without fatigue, boredom, or loss of concentration.',
          'Versatility: Switches seamlessly from writing documents to accounting, design, or communication.',
          'Storage Capacity: Retains vast archives of files instantly searchable whenever needed.',
          'No IQ / Zero Feelings: Possesses no independent emotion or judgment outside programmed logic.',
        ],
      },
      {
        code: '1.4',
        title: 'Interacting with Computer (I/O Devices)',
        body: [
          'Users communicate with a computer through Input Devices (translating human actions into binary signals) and receive feedback through Output Devices (translating binary results into human-readable visuals, print, or sound).',
        ],
        bullets: [
          'Common Input Devices: Keyboard, Mouse, Touchpad, Scanner, Microphone, Webcam, Barcode Reader, Joystick.',
          'Common Output Devices: Monitor (LCD/LED soft copy), Printer (Inkjet/Laser hard copy), Speakers, Headphones, Projector.',
        ],
      },
      {
        code: '1.4.1',
        title: 'Connecting Input-Output Devices & Standard Ports',
        body: [
          'Modern computers connect peripherals via standardized ports or wireless radios. Matching each connector carefully without forcing pins protects both cables and motherboard ports.',
        ],
        table: {
          headers: ['Port / Interface', 'Typical Connected Devices', 'Key Characteristic'],
          rows: [
            ['USB (Type-A / Type-C)', 'Keyboard, mouse, flash drive, printer, external SSD', 'Hot-swappable universal plug-and-play'],
            ['HDMI / DisplayPort / VGA', 'Monitors, TVs, classroom projectors', 'HDMI carries HD video + audio; VGA carries analog video'],
            ['3.5 mm Audio Jack', 'Headphones, speakers, microphones', 'Green = Speaker/Line Out; Pink = Mic In'],
            ['RJ-45 Ethernet', 'Wired LAN / broadband router cable', 'Stable high-speed local network connection'],
            ['Bluetooth / Wi-Fi', 'Wireless keyboards, headsets, printers', 'Cable-free short-range / local radio link'],
          ],
        },
      },
      {
        code: '1.5',
        title: 'Primary Memory vs Secondary Storage',
        body: [
          'Computer storage is divided into Primary Memory (directly accessed by the CPU) and Secondary Storage (long-term non-volatile retention).',
        ],
        bullets: [
          'RAM (Random Access Memory): Fast volatile workspace holding active OS and open apps; clears when power turns off.',
          'ROM (Read-Only Memory): Non-volatile firmware (BIOS/UEFI) holding startup instructions.',
          'Cache Memory: Ultra-fast SRAM inside/beside the CPU buffering frequent instructions.',
          'Secondary Storage: SSD (Solid State Drive — fast flash storage), HDD (magnetic spinning platters), USB Flash Drives, SD Cards, and Optical Discs (CD/DVD).',
        ],
      },
      {
        code: '1.6',
        title: 'Units of Measure for Memory & Storage',
        body: [
          'Digital computers operate on binary electricity (Off = 0, On = 1). Every letter, pixel, and number is encoded using combinations of Bits grouped into Bytes.',
        ],
        table: {
          headers: ['Unit', 'Equivalent Size', 'Practical Context'],
          rows: [
            ['1 Bit (b)', '0 or 1', 'Smallest binary unit of data'],
            ['1 Nibble', '4 Bits', 'Half a byte (one hex digit)'],
            ['1 Byte (B)', '8 Bits', 'Stores roughly 1 ASCII character (e.g., "A")'],
            ['1 Kilobyte (KB)', '1,024 Bytes', 'Short plain-text note or tiny icon'],
            ['1 Megabyte (MB)', '1,024 KB', 'High-res photo or short MP3 song (~3–5 MB)'],
            ['1 Gigabyte (GB)', '1,024 MB', 'RAM capacity (8–16 GB) or HD movie'],
            ['1 Terabyte (TB)', '1,024 GB', 'Modern laptop SSD / external backup drive'],
          ],
        },
      },
      {
        code: '1.7',
        title: 'Software Tools, Safe Sign-Ins & Web Browsing',
        body: [
          'Beyond hardware, daily personal and work fluency relies on safe sign-ins (passphrases, PINs, biometrics, 2FA), organized file systems, web browsers (Chrome, Edge, Firefox), PDF readers, and antivirus hygiene.',
          'Open the 16-Step Computer Basics track in this workspace to practice keyboarding, pointing devices, ISP types, developer tooling, file systems, and browsing step-by-step.',
        ],
      },
    ],
    setA: MODULE_1_SET_A,
    setB: MODULE_1_SET_B,
  },
];
