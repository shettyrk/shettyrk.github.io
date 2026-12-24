// All of the site's content lives in this file.
export const links = {
  email: 'shettyrk29@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ramakrishna-shetty-a65787228/',
  github: 'https://github.com/shettyrk',
  resume: './Ramakrishna_Shetty.pdf',
}

export const nav = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['case-studies', 'Case Studies'], ['education', 'Education'], ['contact', 'Contact'],
]

export const highlights = [
  { to: 3, suffix: '+ Years', label: 'Professional Experience' },
  { to: 95, suffix: '%', label: 'API Response Time Reduction' },
  { to: 50, suffix: '%', label: 'Database Load Reduction' },
  { from: 4, to: 5, prefix: '4–', suffix: '', label: 'Team Members Led' },
]

export const skills = [
  ['Programming Languages', ['Java 11, 17, 21', 'JavaScript', 'SQL']],
  ['Backend Development', ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'RESTful APIs', 'Spring Cloud', 'jOOQ']],
  ['Frontend Development', ['React.js', 'HTML5', 'CSS3', 'JavaScript']],
  ['Databases & Caching', ['MySQL', 'PostgreSQL', 'Redis']],
  ['Messaging & Event Processing', ['RabbitMQ', 'Apache Kafka', 'NATS']],
  ['Software Architecture', ['Microservices', 'Distributed Systems', 'Event-Driven Architecture', 'Multi-Tenant Architecture', 'Object-Oriented Programming', 'SOLID Principles', 'Design Patterns']],
  ['Cloud & DevOps', ['AWS EC2', 'AWS S3', 'Oracle Cloud Infrastructure', 'Docker', 'Docker Compose', 'GitHub Actions', 'Linux']],
  ['Testing & Code Quality', ['JUnit', 'Mockito', 'Postman', 'SonarQube']],
  ['Development Tools', ['Git', 'GitHub', 'IntelliJ IDEA', 'Maven', 'Gradle', 'Swagger', 'Liquibase', 'Jira']],
  ['Reporting & Storage', ['JasperReports', 'MinIO', 'PDF Generation', 'Excel Generation']],
]

export const jobs = [
  {
    role: 'Backend Developer & Team Lead',
    company: 'Sclera VDMS Private Limited',
    when: 'June 2023 – Present',
    where: 'Mangaluru, Karnataka, India',
    about: 'Sclera provides enterprise solutions for facility management, asset monitoring, inspection automation, and IoT-based operations.',
    points: [
      'Lead a team of 4–5 developers, managing sprint planning, task allocation, and feature delivery.',
      'Own the end-to-end development of the enterprise Inspection module.',
      'Built the Attendance Management System backend, including employee, shift, and reporting schemas and REST APIs for tracking and real-time analytics.',
      'Helping break a monolithic application into microservices, a migration now in progress.',
      'Reduced critical API response times from approximately 20 seconds to under one second.',
      'Reduced database load by approximately 50% through Redis caching and SQL query optimization.',
      'Designed and developed scalable RESTful APIs using Java and Spring Boot.',
      'Implemented asynchronous processing and retry mechanisms using RabbitMQ.',
      'Developed automated scheduling and notification services.',
      'Integrated third-party enterprise applications, including Corrigo work order management.',
      'Implemented role-based access control and permission management.',
      'Developed PDF and Excel reporting solutions.',
      'Built offline synchronization workflows for mobile applications.',
      'Coordinated with clients, product managers, frontend developers, and QA engineers.',
      'Participated in requirement gathering, technical discussions, production troubleshooting, and release planning.',
    ],
    tech: 'Java, Spring Boot, MySQL, Redis, RabbitMQ, Docker, Hibernate, Microservices, JasperReports',
  },
  {
    role: 'Software Developer Intern',
    company: 'Access Research Labs',
    when: 'March 2023 – May 2023',
    points: [
      'Optimized Java Streams data processing pipelines, improving execution performance by about 50%.',
      'Debugged multithreading defects in image upload modules.',
    ],
  },
]

// From the resume: products that are live today.
export const live = [
  {
    name: 'Pact Poultry', url: 'https://pactpoultry.in/', host: 'pactpoultry.in', img: './pactpoultry.webp',
    alt: 'Pact Poultry website showing the ERP operations dashboard',
    text: 'A multi-tenant ERP for poultry companies, with a separate database for each company, 117+ REST APIs, 70+ report templates and two offline-first Android apps.',
    tech: 'Java 21, Spring Boot 3, PostgreSQL, React Native',
  },
  {
    name: 'The Shapeshifter', url: 'https://theshapeshifter.in/', host: 'theshapeshifter.in', img: './theshapeshifter.webp',
    alt: 'The Shapeshifter storefront showing sculptural lamps',
    text: 'An e-commerce store with Razorpay payments, Shiprocket delivery, a role-based back office and 325+ integration tests on real PostgreSQL.',
    tech: 'Spring Boot 3, Next.js, PostgreSQL, Oracle Cloud',
  },
]

export const projects = [
  {
    name: 'Enterprise Inspection Management System', kind: 'Professional Project', status: 'Private repository',
    text: 'An enterprise application designed to streamline inspection management, automate operational workflows, and improve visibility into facility maintenance activities.',
    features: ['Dynamic inspection forms', 'Automated inspection scheduling', 'Reactive service management', 'Questionnaires and conditional workflows', 'Offline mobile synchronization', 'Role-based access control', 'Email and SMS notifications', 'PDF and Excel report generation', 'Business intelligence integration', 'Third-party work order integration'],
    tech: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'RabbitMQ', 'JasperReports', 'Docker'],
  },
  {
    name: 'Attendance Management System', kind: 'Professional Project at Sclera',
    text: 'A backend application designed to manage employee attendance, working hours, and attendance records efficiently.',
    features: ['Employee check-in and checkout', 'Working hours calculation', 'Attendance tracking', 'Dynamic filtering', 'Pagination and sorting', 'Type-safe SQL queries'],
    tech: ['Java', 'Spring Boot', 'jOOQ', 'MySQL'],
  },
  {
    name: 'ChitChat – Messaging Application', kind: 'Personal Project', status: 'In development',
    text: 'A microservices-based messaging application designed to explore real-time communication, distributed systems, and cloud deployment.',
    featuresTitle: 'Key features and planned capabilities',
    features: ['User management', 'Chat management', 'Real-time messaging', 'Centralized API Gateway', 'Event-driven communication', 'Redis caching', 'Independent microservices', 'Containerized deployment', 'Cloud hosting'],
    tech: ['Java', 'Spring Boot', 'NATS', 'Redis', 'MySQL', 'Docker', 'Oracle Cloud'],
    url: 'https://github.com/shettyrk/chit-chat',
  },
  {
    name: 'Multi-Tenant SaaS Architecture', kind: 'Personal Project', status: 'Proof of concept',
    text: 'A multi-tenant application architecture designed to support multiple organizations while maintaining database-level data isolation.',
    features: ['Database-per-tenant architecture', 'Dynamic database routing', 'Centralized tenant registry', 'Tenant identification through request headers', 'Shared tenant context library', 'Independent user, billing, and notification services', 'API Gateway', 'Docker Compose orchestration'],
    tech: ['Java 17', 'Spring Boot 3', 'Hibernate 6', 'MySQL', 'Docker'],
  },
]

export const cases = [
  {
    name: 'Reducing API Response Time by 95%', race: true,
    problem: 'A critical enterprise API was taking approximately 20 seconds to respond, negatively affecting user experience.',
    approach: ['Analyzed database performance bottlenecks.', 'Optimized complex SQL queries.', 'Introduced composite database indexes.', 'Implemented Redis caching.', 'Eliminated redundant database calls.'],
    results: ['API response time reduced from 20 seconds to under one second.', 'Approximately 95% improvement in response time.', 'Reduced database workload.', 'Improved application responsiveness.'],
  },
  {
    name: 'Breaking a Monolith into Microservices', status: 'In progress', resultsTitle: 'Goals',
    problem: 'Growing application complexity made independent feature development and maintenance increasingly difficult.',
    approach: ['Identifying service boundaries.', 'Separating business responsibilities.', 'Developing independent REST APIs.', 'Implementing asynchronous communication.', 'Coordinating integration with existing services.'],
    results: ['Better modularity.', 'Simpler maintenance.', 'Clearer separation of responsibilities.', 'More independent feature development.'],
  },
  {
    name: 'Asynchronous Notification System',
    problem: 'Inspection-related notifications required reliable processing without delaying primary business operations.',
    approach: ['Developed a dedicated notification service.', 'Implemented RabbitMQ-based asynchronous processing.', 'Introduced retry mechanisms.', 'Integrated email and SMS notifications.', 'Implemented configurable alert preferences.'],
    results: ['Reduced dependency on synchronous notification processing.', 'Improved failure handling.', 'Improved maintainability and scalability.'],
  },
]

export const exploring = ['Advanced System Design', 'Distributed Systems', 'Apache Kafka', 'Cloud-Native Architecture', 'AI-Assisted Software Development', 'Data Structures and Algorithms', 'Scalable SaaS Architecture', 'Database Performance Engineering', 'CI/CD Automation']
export const interests = ['Trekking', 'Cricket', 'Technology Exploration', 'Building Personal Projects', 'Problem Solving']
