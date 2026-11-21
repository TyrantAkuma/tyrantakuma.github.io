import { Experiment } from '@/types';

export const experimentsData: Experiment[] = [
  {
    id: 'exp-001',
    index: 'EXP-001',
    name: 'Python Network Log Analyser & SQL Ingestion',
    domain: 'Security & Python',
    tagline: 'Automated network log parsing with relational MySQL storage and anomaly queries.',
    description:
      'Engineered a Python utility that parses raw network log files, extracts IP headers, timestamps, and request statuses, and loads them into a structured MySQL database for relational intrusion querying.',
    status: 'OPEN-SOURCE',
    technologies: ['Python', 'MySQL', 'SQL', 'Log Analysis'],
    telemetry: {
      metric: 'Repository',
      value: 'Public on GitHub',
      complexity: 'SQL Index Scans',
    },
    githubUrl: 'https://github.com/tyrantakuma/network-log-analyser',
  },
  {
    id: 'exp-002',
    index: 'EXP-002',
    name: 'Telecom-Based Non-IP Task Coordination',
    domain: 'Patent Research',
    tagline: 'Published patent methodology for real-time task matching over non-IP cellular signaling.',
    description:
      'Contributed to patent 202641105832, detailing a method and system for telecom-based task coordination using non-IP channels, enabling job and task matching in low-connectivity environments.',
    status: 'PATENT PUBLISHED',
    technologies: ['Telecom Signaling', 'Non-IP Channels', 'System Architecture'],
    telemetry: {
      metric: 'Patent Number',
      value: '202641105832',
      complexity: 'Real-Time Dispatch State Machine',
    },
    githubUrl: 'https://github.com/tyrantakuma',
  },
  {
    id: 'exp-003',
    index: 'EXP-003',
    name: 'Arduino Microcontroller Hardware Interfacing',
    domain: 'Robotics & Hardware',
    tagline: 'Sensor data acquisition and actuator control logic in C++ and Arduino.',
    description:
      'Hands-on microcontroller programming and hardware prototyping as Member Technical at Robotics Club VITC, implementing sensor read loops, pin mapping, and actuator control.',
    status: 'ACTIVE',
    technologies: ['Arduino', 'C++', 'Embedded Hardware', 'GPIO'],
    telemetry: {
      metric: 'Club Affiliation',
      value: 'Robotics Club VITC',
      complexity: 'Deterministic Hardware Loop',
    },
    githubUrl: 'https://github.com/tyrantakuma',
  },
  {
    id: 'exp-004',
    index: 'EXP-004',
    name: 'Object-Oriented Software Design & Java Systems',
    domain: 'Software Engineering',
    tagline: 'Core Java and OOP architectures for scalable application development.',
    description:
      'Developing structured software systems adhering to object-oriented programming principles, clean abstractions, and modular design patterns in Java and C++.',
    status: 'ACADEMIC & PROJECTS',
    technologies: ['Java', 'OOP', 'Data Structures', 'C++'],
    telemetry: {
      metric: 'Core Paradigm',
      value: 'Class & Interface Modularity',
      complexity: 'O(1) / O(log N) Collections',
    },
    githubUrl: 'https://github.com/tyrantakuma',
  },
  {
    id: 'exp-005',
    index: 'EXP-005',
    name: 'Networking Basics & Traffic Inspection',
    domain: 'Networking',
    tagline: 'Network protocol fundamentals, OSI layer packet flows, and IP routing.',
    description:
      'Coursework via Cisco Networking Academy covering TCP/IP protocol suites, packet transit, subnetting, and foundational network traffic inspection.',
    status: 'COURSEWORK COMPLETED',
    technologies: ['Networking Protocols', 'TCP/IP', 'Cisco Networking Academy'],
    telemetry: {
      metric: 'Course Issuer',
      value: 'Cisco Networking Academy',
      complexity: 'OSI 7-Layer Model',
    },
    githubUrl: 'https://github.com/tyrantakuma',
  },
  {
    id: 'exp-006',
    index: 'EXP-006',
    name: 'Fundamentals of Solidity & Smart Contracts',
    domain: 'Web3 & FinTech',
    tagline: 'Smart contract development, state variables, and transaction logic on EVM.',
    description:
      'Coursework via Rise In exploring EVM execution, Solidity syntax, state management, and basic decentralized logic relevant to digital infrastructure.',
    status: 'COURSEWORK COMPLETED',
    technologies: ['Solidity', 'Rise In', 'EVM', 'Smart Contracts'],
    telemetry: {
      metric: 'Course Issuer',
      value: 'Rise In',
      complexity: 'Gas & State Storage',
    },
    githubUrl: 'https://github.com/tyrantakuma',
  },
];
