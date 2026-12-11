---
layout: retro-page
title: projects
permalink: /projects.html
desk_icon: "📁"
desk_label: "projects"
desk_order: 3
---

# <span class="term-prompt">&gt;</span> gayathri@defendwithgr <span class="term-path">~</span> ls <span class="term-filename">projects/</span> <span class="term-cursor">█</span>

A collection of cybersecurity projects spanning threat detection, security governance, vulnerability assessment, and infrastructure defence.

---

## [1] Shadow AI Governance Browser Extension
**Date**: Oct 2026 | **Event**: TTSOpen Hackathon – Track Finalist

- Co-built a Manifest V3 browser extension with a SOC dashboard that applies configuration controls to employee AI tool use – blocking 34 unapproved AI agents by default and redacting 14 types of personal data (emails, card numbers, and others) from prompts before they leave the device.
- Designed privacy-first logging that records only the PII type, applicable law, and length – never the original value – and mapped the controls to NIST CSF, ISO 27001, GDPR, PIPEDA, and Quebec’s Law 25.
- Led the Microsoft security integration: set up an Entra-joined Windows 11 test VM, onboarded it to Defender for Endpoint, and documented the SOC workflow and enterprise rollout path (Intune force-install, Purview, SIEM).
- Selected as Track finalists, presenting to enterprise leaders on the main stage at EY Tower, Toronto.

[View on GitHub →](https://github.com/defendwithgr/VerifAI_TTS_2026)

---

## [2] Threat Detection with Amazon GuardDuty
**Date**: Jun 2026 | **Platform**: AWS / NextWork

Hands-on lab enabling Amazon GuardDuty on an AWS account and working through the full investigation workflow — generating sample findings across reconnaissance, EC2 compromise, and C2 communication categories, then triaging each alert against the underlying CloudTrail, VPC Flow Log, and DNS telemetry.

**Tools**: Amazon GuardDuty, AWS CloudTrail, VPC Flow Logs, DNS Logs

[Read more →](/projects/guardduty/)

---

## [3] NYPD 99th Precinct – Security Governance
**Duration**: Feb 2026 – Jun 2026 | **Program**: WiCyS GRC Intensive

Final security governance project for the WiCyS GRC Intensive program, built around the NYPD 99th Precinct case study. Categorized the 99-CMTOS system under FIPS 199, authored a Security Awareness and Training policy, audited 20 security controls in Compyl, and identified and remediated an AC-3 (Access Enforcement) control gap.

**Frameworks & Tools**: FIPS 199, NIST SP 800-53, Compyl, NIST RMF

[Read more →](/projects/wicys-grc/) · <a href="/assets/pdf/wicys-grc-certificate.pdf" target="_blank" rel="noopener">Verify certificate →</a>

---

## [4] Windows Server & Active Directory Home Lab
**Date**: Dec 2025 | **Platform**: Microsoft Azure

Built a Windows Server 2019 environment on Azure from scratch — configured Active Directory, DNS, DHCP, OUs, GPOs, and security groups, and documented the entire setup with screenshots to validate the build.

**Technologies**: Windows Server 2019, Active Directory, Azure, DNS, DHCP, GPO

[Read more →](/projects/azure-homelab/)

---

## [5] Vulnerability Assessment & Penetration Testing (VAPT)
**Duration**: Jan 2025 – Apr 2025 | **Organization**: Kryptos Technologies

Ran vulnerability assessments using Nmap and Nessus across web applications and internal networks, used Metasploit to simulate exploitation, and mapped confirmed attack paths to MITRE ATT&CK to assess how far an adversary could realistically get inside the environment.

**Tools**: Nmap, Nessus, Metasploit, Burp Suite, OWASP ZAP, OpenVAS, MITRE ATT&CK

[Read more →](/projects/vapt/)

---

## [6] Capstone – Cyber Operations Response Plan
**Duration**: Feb 2023 – Mar 2023 | **Client**: Big Leaf Enterprise

University capstone project designing a full incident response plan for a small executive consulting and coaching firm. Worked through threat modeling, defined containment and recovery steps for all major threat categories, and validated the plan against realistic adversary scenarios. Presented to both company leadership and university faculty.

**Frameworks**: NIST SP 800-61 Rev 2, NIST Cybersecurity Framework

[Read more →](/projects/incident-response/)

---

**→ [View GitHub](https://github.com/defendwithgr)**
