# Wonderland — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Wonderland |
| Category | Linux privilege boundaries |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review local execution under different user privileges.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

## 4. Reconnaissance

### Enumeration

The notes move from HTTP and SSH discovery into web directory enumeration and then review local permissions under different accounts.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 7.6p1
80/tcp       http                 
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Review local execution under different user privileges. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 7.6p1 |
| 80/tcp | http | Version not shown |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The local findings involve elevated execution and trust in program dependencies. Review each privilege boundary independently.

The notes cover sudo, SUID and Python. Privileged execution can inherit untrusted paths or dependencies.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### Identity evidence

- A separate identity result in the export records root (UID 0).

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The transcript records UID 0 and a flag-format match. The value is redacted.

## 12. Vulnerability Remediation

Review sudo and SUID inventory and ensure elevated programs load trusted dependencies from protected directories.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Linux privilege boundaries should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Wonderland. The write-up uses text evidence from that room.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 7.6p1 Ubuntu 4ubuntu0.3 (Ubuntu Linux; protocol 2.0)
80/tcp open  http
|_  Supported Methods: GET HEAD POST OPTIONS
```

## Room images

![Wonderland room artwork](../assets/evidence/tryhackme-wonderland-9.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a <IP> — -A
```

Service observations in source order.

```text
22/tcp open  ssh
80/tcp open  http
```
