# Daily Bugle — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Daily Bugle |
| Category | Joomla and database security |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review the web stack and the consequences of database exposure.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

## 4. Reconnaissance

### Enumeration

HTTP, SSH and MySQL were visible in the scan. Identifying Joomla focused the next review on the application and its database boundary.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 7.4
80/tcp       http                 Apache httpd 2.4.6
3306/tcp     mysql                
```

**Observation** 3 distinct open port/protocol entries were recorded.

**Analysis** Review the web stack and the consequences of database exposure. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 7.4 |
| 80/tcp | http | Apache httpd 2.4.6 |
| 3306/tcp | mysql | Version not shown |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The notes identify Joomla SQL injection under CVE-2017-8917 and later record a local permission review. Database exposure and host escalation are separate findings.

The notes identify Joomla SQL injection under CVE-2017-8917. A database query boundary failure can expose application data.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### Identity evidence

- A separate identity result in the export records root (UID 0).

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The transcript records root identity and references user and root objectives. No flag values are published.

## 12. Vulnerability Remediation

Upgrade Joomla, review credential exposure, and enforce least privilege for application database accounts.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Joomla and database security should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Daily Bugle. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT     STATE SERVICE REASON         VERSION
22/tcp   open  ssh
80/tcp   open  http
|_  Supported Methods: GET HEAD POST OPTIONS
3306/tcp open  mysql
```

```text
uid=0(root) gid=0(root) groups=0(root)
```

## Room images

![Daily Bugle room artwork](../assets/evidence/tryhackme-daily-bugle-6.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a <IP> — -A
```

Service observations in source order.

```text
22/tcp   open  ssh
80/tcp   open  http
3306/tcp open  mysql
```
