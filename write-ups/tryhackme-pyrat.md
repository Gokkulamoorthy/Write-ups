# Pyrat — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

The service inventory showed SSH on port 22 and a possible HTTP service on port 8000. The notes discuss a Python service, making application behavior more informative than the scanner’s tentative protocol label. The useful security question is which operations the service accepts and which privileges its process has. The public evidence does not establish the final flag outcome.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Pyrat |
| Category | Python service and access controls |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review the behavior and permissions of the exposed service.

## 3. Tools Used

Tools are not independently identified in this text extract.

## 4. Reconnaissance

### Enumeration

The scan identified SSH and a possible alternate HTTP endpoint. The notes then considered the behavior of a Python service instead of treating the scanner's service guess as definitive.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 8.2p1
8000/tcp     http-alt             
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Review the behavior and permissions of the exposed service. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 8000/tcp | http-alt | Version not shown |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- The scan identified a possible alternate HTTP endpoint.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The service's authentication and authorization decisions matter independently of which protocol the scanner guessed.

The notes discuss a Python service. Its security depends on authenticating operations and constraining what the service identity can access.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The published evidence does not confirm a flag result.

## 12. Vulnerability Remediation

Isolate the process and review access checks and logging for privileged operations.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Python service and access controls should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Pyrat. The write-up uses text evidence from that room.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT     STATE SERVICE  REASON         VERSION
22/tcp   open  ssh      syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.13 (Ubuntu Linux; protocol 2.0)
8000/tcp open  http-alt
|_  Supported Methods: GET HEAD POST OPTIONS
```
