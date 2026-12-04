# Pickle Rick — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Pickle Rick |
| Category | Web application and sudo |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Assess web exposure and local administrative permissions.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

## 4. Reconnaissance

### Enumeration

The scan exposed HTTP and SSH, and the notes focused on web directories before moving to access and local permissions.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 8.2p1
80/tcp       http                 Apache httpd 2.4.41
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Assess web exposure and local administrative permissions. The result is a record of service exposure.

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

The notes treat sudo review as a separate local stage. The web finding and the administrative delegation must both be considered when assessing the impact.

The notes cover HTTP, SSH and sudo. Web service accounts should have tightly constrained administrative rights.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The write-up records an escalation stage. The available public extract does not verify an individual flag value or count.

## 12. Vulnerability Remediation

Review web authorization and remove broad sudo permissions from service accounts.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Web application and sudo should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Pickle Rick. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON  VERSION
22/tcp open  ssh
80/tcp open  http
|_  Supported Methods: GET POST OPTIONS HEAD
```

## Room images

![Pickle Rick room artwork](../assets/evidence/tryhackme-pickle-rick-5.webp)

![Pickle Rick room banner](../assets/evidence/tryhackme-pickle-rick-46.webp)

## Notion scan evidence

Service observations in source order.

```text
22/tcp open  ssh
80/tcp open  http
```
