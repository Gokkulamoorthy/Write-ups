# Lookup — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Lookup |
| Category | Web and Linux services |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Map the HTTP and SSH services and assess trust boundaries.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

## 4. Reconnaissance

### Enumeration

The scan recorded SSH and HTTP. The notes then shifted to application enumeration, since an open SSH port gave no basis for concluding that administrative access was weak.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 8.2p1
80/tcp       http                 Apache httpd 2.4.41
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Map the HTTP and SSH services and assess trust boundaries. The result is a record of service exposure.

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

Web discovery narrows attention to pages and controls that can be assessed independently of SSH.

HTTP and SSH serve distinct application and administrative roles. A service listing alone cannot establish a vulnerability.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

No flag capture is confirmed in the published evidence.

## 12. Vulnerability Remediation

Review application access controls and restrict SSH to approved users and networks.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Web and Linux services should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Lookup. The write-up uses text evidence from that room.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.9 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.41 ((Ubuntu))
|  Supported Methods: GET HEAD POST OPTIONS
```

## Room images

![Lookup room artwork](../assets/evidence/tryhackme-lookup-1.webp)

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
