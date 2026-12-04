# Support — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

The investigation moved from SSH and HTTP discovery into the helpdesk application. The screenshots distinguish an ordinary helpdesk screen, a visible admin-panel entry, and a later administrative-access confirmation. Those are three different observations: seeing a link alone does not prove access. The source records a flag-format value, which is redacted.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Support |
| Category | Web and remote administration |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Map the services described in the lab notes and review access controls.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **gobuster** — Review web directory discovery
- **ffuf** — Review web discovery results

## 4. Reconnaissance

### Enumeration

The notes record SSH and HTTP and refer to web discovery tooling. This separated reachable administrative access from the application review.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 9.6p1
80/tcp       http                 Apache httpd 2.4.58
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Map the services described in the lab notes and review access controls. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 9.6p1 |
| 80/tcp | http | Apache httpd 2.4.58 |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The service evidence describes the accessible surface. Specific access or permission claims require corroboration from the later transcript.

The notes identify HTTP and SSH. The public record here does not establish a specific vulnerability.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

A flag-format value is present in the source notes and omitted here.

## 12. Vulnerability Remediation

Restrict administration, harden authentication and review service logs for unusual access.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Web and remote administration should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Support. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 9.6p1 Ubuntu 3ubuntu13.11 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.58 ((Ubuntu))
|_  Supported Methods: GET HEAD POST OPTIONS
```

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.49.155.55 -- -A
```

Service observations in source order.

```text
22/tcp open  ssh
80/tcp open  http
```
