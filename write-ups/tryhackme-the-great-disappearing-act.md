# The Great Disappearing Act — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

The scan listed SSH and web services, including several high-numbered ports. Some labels were tentative. The HTTP method responses varied across endpoints, which makes a single host-wide description misleading. The later transcript turned to local execution and sudo. It supports a review of host permissions, while the flag outcome remains unconfirmed.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | The Great Disappearing Act |
| Category | Linux application and host controls |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review the relationship between the exposed application and host privileges.

## 3. Tools Used

Tools are not independently identified in this text extract.

## 4. Reconnaissance

### Enumeration

The recorded services extend beyond standard HTTP and SSH ports. Some entries were labeled unknown or tentative by the scanner, so those labels were starting points for inspection.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 9.6p1
80/tcp       http                 nginx 1.24.0
8000/tcp     http-alt             
8080/tcp     http                 SimpleHTTPServer 0.6
9001/tcp     tor-orport?          
13400/tcp    hadoop-datanode      
13401/tcp    http                 
13402/tcp    http                 nginx 1.24.0
13403/tcp    unknown              
13404/tcp    unknown              
```

**Observation** 10 distinct open port/protocol entries were recorded.

**Analysis** Review the relationship between the exposed application and host privileges. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 9.6p1 |
| 80/tcp | http | nginx 1.24.0 |
| 8000/tcp | http-alt | Version not shown |
| 8080/tcp | http | SimpleHTTPServer 0.6 |
| 9001/tcp | tor-orport? | Version not shown |
| 13400/tcp | hadoop-datanode | Version not shown |
| 13401/tcp | http | Version not shown |
| 13402/tcp | http | nginx 1.24.0 |
| 13403/tcp | unknown | Version not shown |
| 13404/tcp | unknown | Version not shown |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.
- The scan identified a possible alternate HTTP endpoint.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD] and [GET, HEAD, OPTIONS]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The notes discuss local application and host permissions. Compare what each service exposes with the rights of its process identity.

The notes cover HTTP, SSH and sudo. The public evidence here supports a review of the application-to-host boundary.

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

Restrict administrative access and periodically audit the rights assigned to application identities.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Linux application and host controls should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / The Great Disappearing Act. The write-up uses text evidence from that room.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT      STATE SERVICE         REASON         VERSION
22/tcp    open  ssh             syn-ack ttl 62 OpenSSH 9.6p1 Ubuntu 3ubuntu13.14 (Ubuntu Linux; protocol 2.0)
80/tcp    open  http            syn-ack ttl 62 nginx 1.24.0 (Ubuntu)
|_  Supported Methods: GET HEAD
8000/tcp  open  http-alt        syn-ack ttl 61
|_  Supported Methods: GET HEAD OPTIONS
8080/tcp  open  http
|_  Supported Methods: GET HEAD
9001/tcp  open  tor-orport?     syn-ack ttl 62
13400/tcp open  hadoop-datanode
|_  Supported Methods: GET HEAD
13401/tcp open  http
13402/tcp open  http            syn-ack ttl 62 nginx 1.24.0 (Ubuntu)
|_  Supported Methods: GET HEAD
13403/tcp open  unknown         syn-ack ttl 62
13404/tcp open  unknown         syn-ack ttl 62
```

## Notion scan evidence

Service observations in source order.

```text
22/tcp    open  ssh
80/tcp    open  http
8000/tcp  open  http-alt
8080/tcp  open  http
9001/tcp  open  tor-orport?
13400/tcp open  hadoop-datanode
13401/tcp open  http
13402/tcp open  http
13403/tcp open  unknown
13404/tcp open  unknown
```
