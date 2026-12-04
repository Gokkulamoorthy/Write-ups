# K2 — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

The Base Camp and later-stage notes record different service inventories. The ticket screenshot confirms that the application accepted a submission. The JWT and directory-service material belongs to later identity checks; it cannot establish which host accepted the ticket. The notes contain flag-format evidence, but the extract does not tie every objective to a specific stage.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | K2 |
| Category | Multi-stage lab |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review how exposed services and configuration affect boundaries across lab stages.

## 3. Tools Used

- **ffuf** — Review web discovery results
- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

## 4. Reconnaissance

### Enumeration

The notes separate Base Camp from later stages. Treat service observations as stage-specific so evidence from Linux services does not get merged with directory services as though it came from a single host.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
22/tcp       ssh                  OpenSSH 8.2p1
53/tcp       domain               
80/tcp       http                 nginx 1.18.0
88/tcp       kerberos-sec         
135/tcp      msrpc                
139/tcp      netbios-ssn          
389/tcp      ldap                 
445/tcp      microsoft-ds?        
464/tcp      kpasswd5?            
593/tcp      ncacn_http           
636/tcp      tcpwrapped           
3268/tcp     ldap                 
3269/tcp     tcpwrapped           
3389/tcp     ms-wbt-server        
9389/tcp     mc-nmf               
49668/tcp    msrpc                
49670/tcp    ncacn_http           
49671/tcp    msrpc                
49674/tcp    msrpc                
49678/tcp    msrpc                
49711/tcp    msrpc                
```

**Observation** 21 distinct open port/protocol entries were recorded across the notes; the entries may belong to different stages.

**Analysis** Review how exposed services and configuration affect boundaries across lab stages. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 53/tcp | domain | Version not shown |
| 80/tcp | http | nginx 1.18.0 |
| 88/tcp | kerberos-sec | Version not shown |
| 135/tcp | msrpc | Version not shown |
| 139/tcp | netbios-ssn | Version not shown |
| 389/tcp | ldap | Version not shown |
| 445/tcp | microsoft-ds? | Version not shown |
| 464/tcp | kpasswd5? | Version not shown |
| 593/tcp | ncacn_http | Version not shown |
| 636/tcp | tcpwrapped | Version not shown |
| 3268/tcp | ldap | Version not shown |
| 3269/tcp | tcpwrapped | Version not shown |
| 3389/tcp | ms-wbt-server | Version not shown |
| 9389/tcp | mc-nmf | Version not shown |
| 49668/tcp | msrpc | Version not shown |
| 49670/tcp | ncacn_http | Version not shown |
| 49671/tcp | msrpc | Version not shown |
| 49674/tcp | msrpc | Version not shown |
| 49678/tcp | msrpc | Version not shown |
| 49711/tcp | msrpc | Version not shown |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.
- Kerberos identified a directory authentication boundary.
- RPC was reachable. The scan output alone does not establish interface permissions.
- LDAP identified a directory service and prompted an identity and access-control review.
- The scan suggested SMB. The question mark indicates that service identification was tentative.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS]. These are observed method advertisements for the scanned endpoints.
- The exported SMB scan reports that message signing was required on a scanned endpoint.

## 6. Vulnerability Identification

### Assessment and reasoning

The review broadened from application and database configuration to directory-oriented services. Each stage needs its own scope and evidence trail.

The notes mention database, web and directory services. Track exposure and privilege separately for each stage.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

Flag-format evidence and user/root references appear in the source. The values and stage-specific access details are omitted.

## 12. Vulnerability Remediation

Restrict service reachability, protect database configuration and review account permissions by stage.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Multi-stage lab should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / K2. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.7 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 nginx 1.18.0 (Ubuntu)
|_  Supported Methods: HEAD GET OPTIONS
```

```text
PORT      STATE SERVICE       REASON          VERSION
53/tcp    open  domain
88/tcp    open  kerberos-sec
135/tcp   open  msrpc
139/tcp   open  netbios-ssn
389/tcp   open  ldap
445/tcp   open  microsoft-ds? syn-ack ttl 126
464/tcp   open  kpasswd5?     syn-ack ttl 126
593/tcp   open  ncacn_http
636/tcp   open  tcpwrapped    syn-ack ttl 126
3268/tcp  open  ldap
3269/tcp  open  tcpwrapped    syn-ack ttl 126
3389/tcp  open  ms-wbt-server
9389/tcp  open  mc-nmf
49668/tcp open  msrpc
49670/tcp open  ncacn_http
49671/tcp open  msrpc
49674/tcp open  msrpc
49678/tcp open  msrpc
49711/tcp open  msrpc
|_    Message signing enabled and required
```

## Room images

![K2 ticket form confirming a submission](../assets/evidence/tryhackme-k2-53.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.146.162.32 -- -A
```

Service observations in source order.

```text
22/tcp open  ssh
80/tcp open  http
53/tcp    open  domain
88/tcp    open  kerberos-sec
135/tcp   open  msrpc
139/tcp   open  netbios-ssn
389/tcp   open  ldap
445/tcp   open  microsoft-ds?
464/tcp   open  kpasswd5?
593/tcp   open  ncacn_http
636/tcp   open  tcpwrapped
3268/tcp  open  ldap
3269/tcp  open  tcpwrapped
3389/tcp  open  ms-wbt-server
9389/tcp  open  mc-nmf
49668/tcp open  msrpc
49670/tcp open  ncacn_http
49671/tcp open  msrpc
49674/tcp open  msrpc
49678/tcp open  msrpc
49711/tcp open  msrpc
```
