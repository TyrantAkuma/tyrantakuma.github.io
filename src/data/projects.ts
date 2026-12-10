import { Project } from '@/types';

export const projectsData: Project[] = [
  {
    id: 'workers-connect-patent',
    slug: 'workers-connect',
    title: 'WORKERS’ CONNECT',
    subtitle: 'System & Method for Telecom-Based Real-Time Task Coordination using Non-IP Channels',
    category: 'Patent & Digital Infrastructure',
    year: '2025 — 2026',
    role: 'Patent Contributor',
    status: 'PATENT PUBLISHED',
    overview:
      'Workers’ Connect is a technology-driven platform concept for connecting workers with relevant employment opportunities. The associated published patent describes a method for real-time task coordination using telecom-based, non-IP communication channels, allowing workers to discover, match with, and access task allocations without requiring continuous IP internet connectivity.',
    architecture: {
      problem:
        'Conventional task allocation and worker discovery platforms rely on persistent IP internet connectivity and mobile applications, creating a structural barrier for workers in low-connectivity regions or non-smartphone environments.',
      solution:
        'Devised a real-time task coordination framework leveraging telecom-based, non-IP communication channels to broadcast, match, and confirm dynamic task coordination requests reliably.',
      decisions: [
        'Utilized non-IP telecom communication channels to eliminate the strict prerequisite of mobile data or IP internet connectivity.',
        'Structured real-time task discovery and matching workflows to operate over standard cellular signaling frameworks.',
        'Associated with research and engineering at Vellore Institute of Technology, Chennai.',
      ],
    },
    technologies: ['Telecom Signaling', 'Non-IP Channels', 'System Design', 'Real-Time Coordination', 'Task Dispatch Architecture'],
    metrics: [
      { label: 'Patent Publication', value: '202641105832', subtext: 'Official Indian Patent Journal' },
      { label: 'Issue Date', value: 'Sep 2, 2026', subtext: 'Published Status' },
      { label: 'Institution', value: 'VIT Chennai', subtext: 'Associated Academic Institution' },
    ],
    links: {
      patent: 'https://ipindiaservices.gov.in',
    },
    visual: {
      accentColor: '#F1F1F1',
      blueprintDiagram: 'telecom-nonip',
    },
  },
  {
    id: 'network-log-analyser',
    slug: 'network-log-analyser',
    title: 'NETWORK LOG ANALYZER',
    subtitle: 'Python & MariaDB Intrusion Log Ingestion (50,000+ KDD Cup 99 Records)',
    category: 'Software Engineering & Security Systems',
    year: '2026',
    role: 'Author & Developer',
    status: 'OPEN-SOURCE',
    overview:
      'Built an intrusion log analyzer ingesting 50,000+ records from the KDD Cup 99 dataset into MariaDB, using optimized bulk ingestion, indexing, and SQL anomaly-detection queries to flag port scans, brute-force attempts, and data exfiltration.',
    architecture: {
      problem:
        'Raw network traffic logs are high-volume and unstructured, making manual inspection and fast anomaly filtering across tens of thousands of records slow and error-prone.',
      solution:
        'Built an automated Python pipeline that ingests 50,000+ KDD Cup 99 records into MariaDB with optimized bulk ingestion and indexing, then executes SQL anomaly-detection queries.',
      decisions: [
        'Ingested 50,000+ records from the KDD Cup 99 dataset using optimized bulk ingestion and relational indexing in MariaDB.',
        'Wrote SQL anomaly-detection queries to flag port scans, brute-force attempts, and data exfiltration.',
        'Maintained clean, public source code on GitHub under @tyrantakuma.',
      ],
    },
    technologies: ['Python', 'MariaDB', 'SQL', 'Linux', 'Indexing'],
    metrics: [
      { label: 'Records Ingested', value: '50,000+', subtext: 'KDD Cup 99 dataset' },
      { label: 'Database', value: 'MariaDB', subtext: 'Indexed bulk ingestion' },
      { label: 'Detection Logic', value: 'SQL Queries', subtext: 'Port scans & exfiltration' },
    ],
    links: {
      github: 'https://github.com/tyrantakuma/network-log-analyser',
    },
    visual: {
      accentColor: '#C4C4C4',
      blueprintDiagram: 'network-log',
    },
  },
  {
    id: 'encrypted-medical-records',
    slug: 'encrypted-medical-records',
    title: 'ENCRYPTED MEDICAL RECORDS SYSTEM',
    subtitle: 'Java & MySQL Healthcare Store with AES-256 Encryption and SHA-256 Integrity',
    category: 'Security & Database Systems',
    year: '2026',
    role: 'Author & Developer',
    status: 'PRODUCTION',
    overview:
      'Designed an indexed relational schema in MySQL managing 10,000+ patient records. Encrypted sensitive fields at rest with AES-256 and verified integrity with SHA-256 hashing behind role-based access control, while preventing SQL injection via parameterized queries, stored procedures, and input validation.',
    architecture: {
      problem:
        'Healthcare record systems must protect sensitive patient data at rest and in transit while maintaining fast indexed lookups and strict protection against SQL injection and unauthorized role access.',
      solution:
        'Implemented a Java and MySQL architecture combining AES-256 field-level encryption, SHA-256 integrity verification, role-based access control, and parameterized queries with stored procedures.',
      decisions: [
        'Designed an indexed relational schema in MySQL managing 10,000+ patient records.',
        'Encrypted sensitive fields at rest with AES-256 and verified integrity with SHA-256 hashing behind role-based access control.',
        'Prevented SQL injection using parameterized queries, stored procedures, and strict input validation.',
      ],
    },
    technologies: ['Java', 'MySQL', 'AES-256', 'SHA-256', 'RBAC'],
    metrics: [
      { label: 'Patient Records', value: '10,000+', subtext: 'Indexed MySQL schema' },
      { label: 'Encryption', value: 'AES-256', subtext: 'Sensitive fields at rest' },
      { label: 'Integrity', value: 'SHA-256', subtext: 'RBAC & SQLi-hardened' },
    ],
    links: {},
    visual: {
      accentColor: '#C4C4C4',
      blueprintDiagram: 'network-log',
    },
  },
  {
    id: 'robotics-embedded-systems',
    slug: 'robotics-club-vitc',
    title: 'ROBOTICS & EMBEDDED SYSTEMS',
    subtitle: 'Hardware Interfacing & Microcontroller Systems at Robotics Club VITC',
    category: 'Robotics & Embedded Systems',
    year: '2026 — Present',
    role: 'Member Technical',
    status: 'ACTIVE EXPLORATION',
    overview:
      'Active hands-on exploration in robotics and embedded systems as a Technical Member at Robotics Club VITC. Focuses on Arduino microcontrollers, hardware sensor interfacing, actuator control logic, and C++ programming for autonomous robotic assemblies.',
    architecture: {
      problem:
        'Bridging computational logic with real-world physical actuation requires precise microcontroller programming, deterministic timing loops, and robust electrical sensor interfacing.',
      solution:
        'Collaborating on robotics systems and microcontroller automation projects within the Robotics Club VITC engineering team, using C++ and Arduino for hardware control.',
      decisions: [
        'Utilizing C++ and Arduino for microcontroller-level sensor acquisition and motor driver actuation.',
        'Participating in on-site lab sessions and technical workshops at VIT Chennai campus.',
        'Focusing on embedded fundamentals, circuit design, and hardware-software integration.',
      ],
    },
    technologies: ['Arduino', 'C++', 'Embedded Systems', 'Sensor Interfacing', 'Motor Control'],
    metrics: [
      { label: 'Club Role', value: 'Member Technical', subtext: 'Robotics Club VITC' },
      { label: 'Platform', value: 'Arduino & C++', subtext: 'Microcontroller hardware' },
      { label: 'Location', value: 'VIT Chennai', subtext: 'On-site technical lab' },
    ],
    links: {
      github: 'https://github.com/tyrantakuma',
    },
    visual: {
      accentColor: '#858585',
      blueprintDiagram: 'embedded-arduino',
    },
  },
];
