# MaritiniAD — Write-up

By D4rkMaN · Hack Smarter

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | Hack Smarter |
| Room | MaritiniAD |
| Category | Directory and management services |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review directory, file-sharing and remote management exposure.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

## 4. Reconnaissance

### Enumeration

LDAP, Kerberos, SMB and Windows management observations suggested a directory-centered review. The notes separate initial host access from later domain enumeration.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
53/tcp       domain               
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
5985/tcp     http                 Microsoft HTTPAPI httpd 2.0
9389/tcp     mc-nmf               
49664/tcp    msrpc                
49666/tcp    msrpc                
49670/tcp    msrpc                
49672/tcp    msrpc                
49677/tcp    msrpc                
49678/tcp    ncacn_http           
49697/tcp    msrpc                
49709/tcp    msrpc                
49926/tcp    msrpc                
```

**Observation** 23 distinct open port/protocol entries were recorded.

**Analysis** Review directory, file-sharing and remote management exposure. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 53/tcp | domain | Version not shown |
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
| 5985/tcp | http | Microsoft HTTPAPI httpd 2.0 |
| 9389/tcp | mc-nmf | Version not shown |
| 49664/tcp | msrpc | Version not shown |
| 49666/tcp | msrpc | Version not shown |
| 49670/tcp | msrpc | Version not shown |
| 49672/tcp | msrpc | Version not shown |
| 49677/tcp | msrpc | Version not shown |
| 49678/tcp | ncacn_http | Version not shown |
| 49697/tcp | msrpc | Version not shown |
| 49709/tcp | msrpc | Version not shown |
| 49926/tcp | msrpc | Version not shown |


- Kerberos identified a directory authentication boundary.
- RPC was reachable. The scan output alone does not establish interface permissions.
- LDAP identified a directory service and prompted an identity and access-control review.
- The scan suggested SMB. The question mark indicates that service identification was tentative.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The source discusses service-account authentication and delegated access. These describe different privilege boundaries from the initial host finding.

The notes discuss Kerberos, LDAP, SMB and WinRM. Each exposes a distinct identity or management boundary.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

A user objective is referenced in the source. The published evidence does not independently confirm capture.

## 12. Vulnerability Remediation

Audit delegated privileges, constrain WinRM, enforce appropriate SMB protections and review LDAP access policy.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Directory and management services should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: Hack Smarter room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, Hack Smarter / MaritiniAD. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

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
3389/tcp  open  ms-wbt-server syn-ack ttl 126
5985/tcp  open  http
9389/tcp  open  mc-nmf
49664/tcp open  msrpc
49666/tcp open  msrpc
49670/tcp open  msrpc
49672/tcp open  msrpc
49677/tcp open  msrpc
49678/tcp open  ncacn_http
49697/tcp open  msrpc
49709/tcp open  msrpc
49926/tcp open  msrpc
```

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a <IP> — -A
rustscan -a 10.0.31.33 -- -A
```

Service observations in source order.

```text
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
5985/tcp  open  http
9389/tcp  open  mc-nmf
49664/tcp open  msrpc
49666/tcp open  msrpc
49670/tcp open  msrpc
49672/tcp open  msrpc
49677/tcp open  msrpc
49678/tcp open  ncacn_http
49697/tcp open  msrpc
49709/tcp open  msrpc
49926/tcp open  msrpc
```
