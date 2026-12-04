# RootMe — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | RootMe |
| Category | Upload handling and local privileges |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Assess whether uploads and elevated executables preserve privilege boundaries.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

## 4. Reconnaissance

### Enumeration

SSH and HTTP were visible. Directory enumeration led the investigation toward the web application's upload capability.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 8.2p1
80/tcp       http                 Apache httpd 2.4.41
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Assess whether uploads and elevated executables preserve privilege boundaries. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 80/tcp | http | Apache httpd 2.4.41 |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The initial finding crossed the upload-to-execution boundary. Local review then identified an improperly privileged executable as a separate weakness.

An upload feature can create code execution risk when storage and execution are combined. Elevated file permissions increase local impact.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### Identity evidence

- The exported transcript shows the web service identity www-data (UID 33).
- A separate identity result in the export records root (UID 0).

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The transcript records UID 0 and contains a flag-format value. The value is redacted.

## 12. Vulnerability Remediation

Store uploads outside executable paths and review SUID assignments against an approved baseline.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Upload handling and local privileges should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / RootMe. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.13 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.41 ((Ubuntu))
|_  Supported Methods: GET HEAD POST OPTIONS
```

## Room images

![RootMe terminal artwork](../assets/evidence/tryhackme-rootme-4.webp)

![RootMe lab upload form confirming a successful upload](../assets/evidence/tryhackme-rootme-43.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.48.181.103 -- -A
```

Service observations in source order.

```text
22/tcp open  ssh
80/tcp open  http
```
