# Attacktive Directory — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Attacktive Directory |
| Category | Active Directory authentication |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review directory services and Kerberos account settings.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

## 4. Reconnaissance

### Enumeration

DNS, Kerberos, LDAP and SMB showed that the environment needed directory-focused enumeration. HTTP and remote management endpoints represented additional service boundaries.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
53/tcp       domain               
80/tcp       http                 Microsoft IIS httpd 10.0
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
47001/tcp    http                 Microsoft HTTPAPI httpd 2.0
49664/tcp    msrpc                
49665/tcp    msrpc                
49667/tcp    msrpc                
49668/tcp    ncacn_http           
49669/tcp    msrpc                
49671/tcp    msrpc                
49673/tcp    msrpc                
49677/tcp    msrpc                
49685/tcp    msrpc                
49695/tcp    msrpc                
```

**Observation** 26 distinct open port/protocol entries were recorded.

**Analysis** Review directory services and Kerberos account settings. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 53/tcp | domain | Version not shown |
| 80/tcp | http | Microsoft IIS httpd 10.0 |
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
| 47001/tcp | http | Microsoft HTTPAPI httpd 2.0 |
| 49664/tcp | msrpc | Version not shown |
| 49665/tcp | msrpc | Version not shown |
| 49667/tcp | msrpc | Version not shown |
| 49668/tcp | ncacn_http | Version not shown |
| 49669/tcp | msrpc | Version not shown |
| 49671/tcp | msrpc | Version not shown |
| 49673/tcp | msrpc | Version not shown |
| 49677/tcp | msrpc | Version not shown |
| 49685/tcp | msrpc | Version not shown |
| 49695/tcp | msrpc | Version not shown |


- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.
- Kerberos identified a directory authentication boundary.
- RPC was reachable. The scan output alone does not establish interface permissions.
- LDAP identified a directory service and prompted an identity and access-control review.
- The scan suggested SMB. The question mark indicates that service identification was tentative.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST, TRACE]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The notes discuss Kerberos preauthentication and later Windows access. Account settings and management permissions determine the impact beyond service exposure.

The notes discuss accounts without Kerberos preauthentication. Such configurations make certain account secrets more exposed to offline guessing.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

User and root objective references appear in the notes. Individual captures are not confirmed in this extract.

## 12. Vulnerability Remediation

Require Kerberos preauthentication where supported, use strong account secrets, and monitor authentication events.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Active Directory authentication should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Attacktive Directory. The write-up uses text evidence from that room.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT      STATE SERVICE       REASON          VERSION
53/tcp    open  domain
80/tcp    open  http          syn-ack ttl 126 Microsoft IIS httpd 10.0
|   Supported Methods: OPTIONS TRACE GET HEAD POST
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
5985/tcp  open  http
9389/tcp  open  mc-nmf
47001/tcp open  http
49664/tcp open  msrpc
49665/tcp open  msrpc
49667/tcp open  msrpc
49668/tcp open  ncacn_http
49669/tcp open  msrpc
49671/tcp open  msrpc
49673/tcp open  msrpc
49677/tcp open  msrpc
49685/tcp open  msrpc
49695/tcp open  msrpc
```

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a <IP> — -A
```

Service observations in source order.

```text
53/tcp    open  domain
80/tcp    open  http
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
47001/tcp open  http
49664/tcp open  msrpc
49665/tcp open  msrpc
49667/tcp open  msrpc
49668/tcp open  ncacn_http
49669/tcp open  msrpc
49671/tcp open  msrpc
49673/tcp open  msrpc
49677/tcp open  msrpc
49685/tcp open  msrpc
49695/tcp open  msrpc
```
