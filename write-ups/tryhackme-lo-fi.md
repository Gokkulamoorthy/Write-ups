# Lo-Fi — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Lo-Fi |
| Category | Local file inclusion |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review how the web application handles requests for files.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

## 4. Reconnaissance

### Enumeration

The scan identified SSH and HTTP. The investigation narrowed to web requests that select files.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 8.2p1
80/tcp       http                 Apache httpd 2.2.22
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Review how the web application handles requests for files. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 80/tcp | http | Apache httpd 2.2.22 |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The notes describe local file inclusion. The finding concerns which files the application can read on behalf of an unauthenticated client.

Local file inclusion indicates that a request can reach files outside the intended application resource set.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The notes reference a flag file. The public evidence records the file-read finding and omits the flag value.

## 12. Vulnerability Remediation

Map input to fixed resource identifiers and limit filesystem permissions of the web service.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Local file inclusion should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Lo-Fi. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.4 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 61 Apache httpd 2.2.22 ((Ubuntu))
|_  Supported Methods: GET POST OPTIONS
```

## Room images

![Lo-Fi headphones artwork](../assets/evidence/tryhackme-lo-fi-7.webp)

![Lo-Fi music application landing page](../assets/evidence/tryhackme-lo-fi-49.webp)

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
