# Recruit — Write-up

By D4rkMaN · TryHackMe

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

Tools named in the notes: RustScan, Nmap.

## 4. Reconnaissance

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

## 6. Vulnerability Identification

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

Flag values are redacted.

## 12. Vulnerability Remediation

Review application route authorization and limit SSH network reachability.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Web and SSH exposure should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
