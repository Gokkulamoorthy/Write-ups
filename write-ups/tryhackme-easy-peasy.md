# Easy Peasy — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

The scan located HTTP on ports 80 and 65524 and SSH on 6498. Checking each application separately mattered because the two HTTP responses advertised different method sets. The source screenshot shows several possible encodings for a short input; that ranking was a lead, not a verified decoding. The later transcript moves to scheduled jobs and references user and root objectives.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Easy Peasy |
| Category | Web exposure and scheduled jobs |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review the web service and integrity of scheduled execution.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

## 4. Reconnaissance

### Enumeration

The scan reported HTTP and SSH on both conventional and nonstandard ports. That made per-port enumeration more useful than assuming services from port numbers alone.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
80/tcp       http                 nginx 1.16.1
6498/tcp     ssh                  OpenSSH 7.6p1
65524/tcp    http                 Apache httpd 2.4.43
```

**Observation** 3 distinct open port/protocol entries were recorded.

**Analysis** Review the web service and integrity of scheduled execution. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 80/tcp | http | nginx 1.16.1 |
| 6498/tcp | ssh | OpenSSH 7.6p1 |
| 65524/tcp | http | Apache httpd 2.4.43 |


- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.
- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD] and [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The later notes review scheduled execution and the ownership of content a privileged job depends on.

Privileged scheduled execution becomes unsafe when a lower-privileged identity can change a job or dependency.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The source references user and root objectives. This extract does not independently verify both captures.

## 12. Vulnerability Remediation

Restrict job permissions, review parent directory ownership and monitor changes to scheduling configuration.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Web exposure and scheduled jobs should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Easy Peasy. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT      STATE SERVICE REASON         VERSION
80/tcp    open  http    syn-ack ttl 62 nginx 1.16.1
|_  Supported Methods: GET HEAD
6498/tcp  open  ssh     syn-ack ttl 62 OpenSSH 7.6p1 Ubuntu 4ubuntu0.3 (Ubuntu Linux; protocol 2.0)
65524/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.43 ((Ubuntu))
|_  Supported Methods: GET POST OPTIONS HEAD
```

## Room images

![Easy Peasy room artwork](../assets/evidence/tryhackme-easy-peasy-10.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.48.154.153 -- -A
```

Service observations in source order.

```text
80/tcp    open  http
6498/tcp  open  ssh
65524/tcp open  http
```
