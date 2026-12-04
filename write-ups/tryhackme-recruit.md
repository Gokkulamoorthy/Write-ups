# Recruit — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

SSH, DNS and HTTP appeared in the scan. The source screenshots then follow the candidate application workflow. The administrative view displays candidate records and approval and rejection controls, making unauthorized access to that view significant for both confidentiality and integrity. The screenshots support an application-access finding; service banners alone could not establish it.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Recruit |
| Category | Web and SSH exposure |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Distinguish the public application surface from remote administration.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

## 4. Reconnaissance

### Enumeration

The scan recorded SSH, DNS and HTTP. DNS indicated an additional discovery surface alongside the web application.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 8.2p1
53/tcp       domain               ISC BIND 9.16.1
80/tcp       http                 Apache httpd 2.4.41
```

**Observation** 3 distinct open port/protocol entries were recorded.

**Analysis** Distinguish the public application surface from remote administration. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 53/tcp | domain | ISC BIND 9.16.1 |
| 80/tcp | http | Apache httpd 2.4.41 |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

Keep public application observations separate from remote-administration findings. The notes provide service evidence, but the banner list alone does not establish the cause of a weakness.

The notes show HTTP and SSH discovery. Tool references and open services alone do not confirm a root cause.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

No verified flag result is shown in the public extract.

## 12. Vulnerability Remediation

Review application route authorization and limit SSH network reachability.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Web and SSH exposure should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Recruit. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.7 (Ubuntu Linux; protocol 2.0)
53/tcp open  domain
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.41 ((Ubuntu))
|_  Supported Methods: GET HEAD POST OPTIONS
```

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.49.144.73 -- -A
```

Service observations in source order.

```text
22/tcp open  ssh
53/tcp open  domain
80/tcp open  http
```
