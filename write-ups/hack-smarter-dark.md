# Dark — Write-up

By D4rkMaN · Hack Smarter

## Room walkthrough

The web investigation identified WordPress. A dashboard screenshot shows an update notice, which establishes that an update was offered but does not establish the installed version. The scan and advisory list therefore need to be read separately from the host transcript, where UID 0 provides direct evidence of root access. The notes reference user and root objectives.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | Hack Smarter |
| Room | Dark |
| Category | WordPress and host security |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review the CMS, installed components and host execution boundaries.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

## 4. Reconnaissance

### Enumeration

The notes begin with SSH and HTTP discovery and identify a WordPress application. The CMS and installed extensions are more informative than the generic HTTP banner.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 8.9p1
80/tcp       http                 Apache httpd 2.4.52
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Review the CMS, installed components and host execution boundaries. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.9p1 |
| 80/tcp | http | Apache httpd 2.4.52 |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

Multiple advisories were considered. Candidate advisories are distinguished from verified findings, and local scheduled-task and permission observations are considered separately.

The notes list several candidate advisories. Evaluate each against the installed component and version before assigning a finding.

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

The transcript records UID 0 and references user and root objectives. Any flag values are omitted.

## 12. Vulnerability Remediation

Update WordPress and extensions, remove unused plugins, and review upload and scheduled-task permissions.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

WordPress and host security should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: Hack Smarter room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, Hack Smarter / Dark. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.9p1 Ubuntu 3ubuntu0.15 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.52 ((Ubuntu))
|_  Supported Methods: GET HEAD POST OPTIONS
```

```text
uid=0(root) gid=0(root) groups=0(root)
```

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.0.25.117 -- -A
```

Service observations in source order.

```text
22/tcp open  ssh
80/tcp open  http
```
