# Team — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Team |
| Category | File access and task permissions |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Assess web file handling and the privileges of scheduled tasks.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery
- **ffuf** — Review web discovery results

## 4. Reconnaissance

### Enumeration

The notes move from FTP, SSH and HTTP discovery into web directory and virtual-host enumeration. This helped establish that a port scan alone had not described the entire application surface.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
21/tcp       ftp                  vsftpd 3.0.5
22/tcp       ssh                  OpenSSH 8.2p1
80/tcp       http                 Apache httpd 2.4.41
```

**Observation** 3 distinct open port/protocol entries were recorded.

**Analysis** Assess web file handling and the privileges of scheduled tasks. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 21/tcp | ftp | vsftpd 3.0.5 |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 80/tcp | http | Apache httpd 2.4.41 |


- File-transfer access and permissions were relevant to the room’s exposed storage.
- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

Local file inclusion was a separate file-access finding. The later review of scheduled execution focused on who could modify privileged dependencies.

The notes identify local file inclusion and discuss privileged jobs. File access and task integrity require separate controls.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

User and root objectives appear in the notes, along with a redacted flag-format match. The extract does not associate that match with both objectives.

## 12. Vulnerability Remediation

Allowlist application file identifiers and remove untrusted write access from privileged jobs and their parent directories.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

File access and task permissions should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Team. The write-up uses text evidence from that room.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
21/tcp open  ftp     syn-ack ttl 62 vsftpd 3.0.5
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.13 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.41 ((Ubuntu))
|_  Supported Methods: OPTIONS HEAD GET POST
```

## Room images

![Team room artwork](../assets/evidence/tryhackme-team-3.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a <IP> — -A
```

Service observations in source order.

```text
21/tcp open  ftp
22/tcp open  ssh
80/tcp open  http
```
