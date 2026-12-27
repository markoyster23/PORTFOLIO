/**
 * Reusable Online Organization Logos (no local image copies)
 * Verified remote CDN sources with automatic monogram fallback in certifications.js.
 */
const ORG_LOGOS = {
  databricks: {
    url: 'https://cdn.simpleicons.org/databricks/FF3621',
    alt: 'Databricks logo'
  },
  openai: {
    url: 'https://api.iconify.design/simple-icons/openai.svg?color=%2310A37F',
    alt: 'OpenAI logo'
  },
  ibm: {
    url: 'https://api.iconify.design/simple-icons/ibm.svg?color=%230F62FE',
    alt: 'IBM logo'
  },
  anthropic: {
    url: 'https://cdn.simpleicons.org/anthropic/D97757',
    alt: 'Anthropic logo'
  },
  mavenSilicon: {
    url: 'https://www.google.com/s2/favicons?domain=maven-silicon.com&sz=128',
    alt: 'Maven Silicon logo'
  },
  cisco: {
    url: 'https://cdn.simpleicons.org/cisco/049FD9',
    alt: 'Cisco logo'
  },
  aws: {
    url: 'https://api.iconify.design/simple-icons/amazonaws.svg?color=%23FF9900',
    alt: 'Amazon Web Services logo'
  },
  forage: {
    url: 'https://icons.duckduckgo.com/ip3/theforage.com.ico',
    alt: 'Forage logo'
  }
};

/**
 * Centralized Certifications & Credentials Data
 * Add `verificationUrl` (genuine external verification link) or
 * `certificateUrl` (e.g. "assets/certificates/databricks-ai-agents.pdf")
 * to automatically enable the "View Credential" / "View Certificate" buttons.
 */
window.CERTIFICATIONS_DATA = [
  {
    id: 'databricks-ai-agent-fundamentals',
    title: 'Academy Accreditation – AI Agent Fundamentals',
    issuer: 'Databricks',
    issuerCode: 'DB',
    issuerAccent: '#FF3621',
    logoUrl: ORG_LOGOS.databricks.url,
    logoAlt: ORG_LOGOS.databricks.alt,
    issued: 'December 2026',
    expires: null,
    credentialId: '205366881',
    categories: ['Artificial Intelligence'],
    verificationUrl: 'https://credentials.databricks.com/6ba3ac17-be08-45ce-9a11-031627edc342',
    certificateUrl: null
  },
  {
    id: 'openai-ai-foundations',
    title: 'AI Foundations',
    issuer: 'OpenAI',
    issuerCode: 'OAI',
    issuerAccent: '#10A37F',
    logoUrl: ORG_LOGOS.openai.url,
    logoAlt: ORG_LOGOS.openai.alt,
    issued: 'December 2026',
    expires: 'June 2027',
    credentialId: '205366130',
    categories: ['Artificial Intelligence'],
    verificationUrl: 'https://oaiacademy.credential.net/45a8bf0c-fcf2-41d2-9ca9-7a0ec3b67f73',
    certificateUrl: null
  },
  {
    id: 'ibm-ai-literacy',
    title: 'AI Literacy',
    issuer: 'Student Ambassador Program with IBM SkillsBuild',
    issuerCode: 'IBM',
    issuerAccent: '#0F62FE',
    logoUrl: ORG_LOGOS.ibm.url,
    logoAlt: ORG_LOGOS.ibm.alt,
    issued: 'December 2026',
    expires: null,
    credentialId: 'e6715dc1-20d7-4e1e-97b6-5ebee3a3cb3d',
    categories: ['Artificial Intelligence'],
    verificationUrl: 'https://www.credly.com/earner/earned/badge/e6715dc1-20d7-4e1e-97b6-5ebee3a3cb3d',
    certificateUrl: null
  },
  {
    id: 'anthropic-claude-code-101',
    title: 'Claude Academy: Claude Code 101',
    issuer: 'Anthropic',
    issuerCode: 'A',
    issuerAccent: '#D97757',
    logoUrl: ORG_LOGOS.anthropic.url,
    logoAlt: ORG_LOGOS.anthropic.alt,
    issued: 'December 2026',
    expires: null,
    credentialId: '8039be9df06b759d8266bda8d5d565a4',
    categories: ['Artificial Intelligence'],
    verificationUrl: 'https://academy.claude.com/verify/8039be9df06b759d8266bda8d5d565a4',
    certificateUrl: null
  },
  {
    id: 'anthropic-ai-fluency',
    title: 'Claude Academy: AI Fluency – Framework and Foundations',
    issuer: 'Anthropic',
    issuerCode: 'A',
    issuerAccent: '#D97757',
    logoUrl: ORG_LOGOS.anthropic.url,
    logoAlt: ORG_LOGOS.anthropic.alt,
    issued: 'December 2026',
    expires: null,
    credentialId: 'dcc8af94e6e122c6b1db98246a09a7e5',
    categories: ['Artificial Intelligence'],
    verificationUrl: 'https://academy.claude.com/verify/dcc8af94e6e122c6b1db98246a09a7e5',
    certificateUrl: null
  },
  {
    id: 'maven-embedded-system-design',
    title: 'Embedded System Design',
    issuer: 'Maven Silicon',
    issuerCode: 'MS',
    issuerAccent: '#38BDF8',
    logoUrl: ORG_LOGOS.mavenSilicon.url,
    logoAlt: ORG_LOGOS.mavenSilicon.alt,
    issued: 'June 2026',
    expires: null,
    credentialId: 'MS40801',
    categories: ['Embedded Systems & VLSI'],
    verificationUrl: 'https://elearn.maven-silicon.com/verify/MS40801',
    certificateUrl: null
  },
  {
    id: 'maven-vlsi-soc',
    title: 'VLSI System on Chip (SoC)',
    issuer: 'Maven Silicon',
    issuerCode: 'MS',
    issuerAccent: '#38BDF8',
    logoUrl: ORG_LOGOS.mavenSilicon.url,
    logoAlt: ORG_LOGOS.mavenSilicon.alt,
    issued: null,
    expires: null,
    credentialId: 'MS40022',
    categories: ['Embedded Systems & VLSI'],
    verificationUrl: 'https://elearn.maven-silicon.com/verify/MS40022',
    certificateUrl: null
  },
  {
    id: 'cisco-packet-tracer',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    issuerCode: 'CNA',
    issuerAccent: '#049FD9',
    logoUrl: ORG_LOGOS.cisco.url,
    logoAlt: ORG_LOGOS.cisco.alt,
    issued: 'April 2026',
    expires: null,
    credentialId: '523a2e93-59f5-4950-be98-42b5537373fd',
    categories: ['Networking'],
    verificationUrl: null,
    certificateUrl: null
  },
  {
    id: 'aws-ml-foundations',
    title: 'AWS Educate Machine Learning Foundations – Training Badge',
    issuer: 'Amazon Web Services',
    issuerCode: 'AWS',
    issuerAccent: '#FF9900',
    logoUrl: ORG_LOGOS.aws.url,
    logoAlt: ORG_LOGOS.aws.alt,
    issued: 'February 2026',
    expires: null,
    credentialId: null,
    categories: ['Cloud Computing', 'Artificial Intelligence'],
    verificationUrl: 'https://www.credly.com/badges/76f7b663-6479-4a67-94d6-8bba90d35f91/linked_in_profile',
    certificateUrl: null
  },
  {
    id: 'aws-cloud-101',
    title: 'AWS Educate Introduction to Cloud 101 – Training Badge',
    issuer: 'Amazon Web Services',
    issuerCode: 'AWS',
    issuerAccent: '#FF9900',
    logoUrl: ORG_LOGOS.aws.url,
    logoAlt: ORG_LOGOS.aws.alt,
    issued: 'February 2026',
    expires: null,
    credentialId: null,
    categories: ['Cloud Computing'],
    verificationUrl: 'https://www.credly.com/badges/c144d436-f30c-48c0-9dfa-81ec18c39f80/linked_in_profile',
    certificateUrl: null
  },
  {
    id: 'aws-generative-ai',
    title: 'AWS Educate Introduction to Generative AI – Training Badge',
    issuer: 'Amazon Web Services',
    issuerCode: 'AWS',
    issuerAccent: '#FF9900',
    logoUrl: ORG_LOGOS.aws.url,
    logoAlt: ORG_LOGOS.aws.alt,
    issued: 'February 2026',
    expires: null,
    credentialId: null,
    categories: ['Cloud Computing', 'Artificial Intelligence'],
    verificationUrl: 'https://www.credly.com/badges/afae5ae1-49ba-4744-ad4e-3e1015673335/linked_in_profile',
    certificateUrl: null
  },
  {
    id: 'forage-deloitte-data-analytics',
    title: 'Deloitte Australia – Data Analytics Job Simulation',
    issuer: 'Forage',
    issuerCode: 'F',
    issuerAccent: '#86BC25',
    logoUrl: ORG_LOGOS.forage.url,
    logoAlt: ORG_LOGOS.forage.alt,
    issued: 'January 2026',
    expires: null,
    credentialId: 'Eqc5bZbXiyeJp93ba',
    categories: ['Professional Development'],
    verificationUrl: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_vyXC2jhiquQrJZae9_1768626269859_completion_certificate.pdf',
    certificateUrl: null
  },
  {
    id: 'forage-jpmorgan-excel',
    title: 'JPMorgan Chase & Co. – Excel Skills Job Simulation',
    issuer: 'Forage',
    issuerCode: 'F',
    issuerAccent: '#60A5FA',
    logoUrl: ORG_LOGOS.forage.url,
    logoAlt: ORG_LOGOS.forage.alt,
    issued: 'August 2024',
    expires: null,
    credentialId: 'fxx7pPb6cPoYCj6Nt',
    categories: ['Professional Development'],
    verificationUrl: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/JPMorgan%20Chase%20Corporate/XiuvjcwqWRqH9oy38_JPMorgan%20Chase%20&%20Co._vyXC2jhiquQrJZae9_1724819128255_completion_certificate.pdf',
    certificateUrl: null
  }
];
