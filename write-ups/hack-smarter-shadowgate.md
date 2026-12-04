# ShadowGate — Write-up

By D4rkMaN · Hack Smarter

## Room walkthrough

The recorded DNS, Kerberos, LDAP, SMB and HTTP services placed the web server in a directory authentication environment. The notes identify ESC8 in certificate enrollment. The meaningful assessment question was whether the enrollment endpoint protected the identity requesting a certificate. The service inventory and the noted enrollment weakness support a configuration review; the public extract does not confirm a final flag capture.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | Hack Smarter |
| Room | ShadowGate |
| Category | Active Directory Certificate Services |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review certificate enrollment as a directory identity boundary.

## 3. Tools Used

Tools are not independently identified in this text extract.

## 4. Reconnaissance

### Enumeration

The notes record DNS, Kerberos, LDAP, SMB and IIS-related observations. The investigation focused on the role of web enrollment in the directory environment.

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
636/tcp      ssl                  
3268/tcp     ldap                 
3269/tcp     ssl                  
3389/tcp     ms-wbt-server        
5985/tcp     http                 Microsoft HTTPAPI httpd 2.0
9389/tcp     mc-nmf               
49664/tcp    msrpc                
49667/tcp    msrpc                
49668/tcp    msrpc                
54262/tcp    ncacn_http           
54264/tcp    msrpc                
54276/tcp    msrpc                
54290/tcp    msrpc                
54306/tcp    msrpc                
61378/tcp    msrpc                
```

**Observation** 24 distinct open port/protocol entries were recorded.

**Analysis** Review certificate enrollment as a directory identity boundary. The result is a record of service exposure.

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
| 636/tcp | ssl | Version not shown |
| 3268/tcp | ldap | Version not shown |
| 3269/tcp | ssl | Version not shown |
| 3389/tcp | ms-wbt-server | Version not shown |
| 5985/tcp | http | Microsoft HTTPAPI httpd 2.0 |
| 9389/tcp | mc-nmf | Version not shown |
| 49664/tcp | msrpc | Version not shown |
| 49667/tcp | msrpc | Version not shown |
| 49668/tcp | msrpc | Version not shown |
| 54262/tcp | ncacn_http | Version not shown |
| 54264/tcp | msrpc | Version not shown |
| 54276/tcp | msrpc | Version not shown |
| 54290/tcp | msrpc | Version not shown |
| 54306/tcp | msrpc | Version not shown |
| 61378/tcp | msrpc | Version not shown |


- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.
- Kerberos identified a directory authentication boundary.
- RPC was reachable. The scan output alone does not establish interface permissions.
- LDAP identified a directory service and prompted an identity and access-control review.
- The scan suggested SMB. The question mark indicates that service identification was tentative.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST, TRACE]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

ESC8 concerns the protections on enrollment endpoints and the effect of NTLM relay on certificate-based identity. The write-up presents the trust-boundary finding and the defensive controls.

The notes identify ESC8, an NTLM relay exposure associated with improperly protected AD CS web enrollment.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The source identifies the enrollment finding. A separate flag result is not established by this extract.

## 12. Vulnerability Remediation

Disable unnecessary enrollment endpoints, enforce HTTPS and Extended Protection for Authentication where applicable, and review NTLM policy.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Active Directory Certificate Services should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: Hack Smarter room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, Hack Smarter / ShadowGate. The write-up uses text evidence from that room.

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
3268/tcp  open  ldap
3389/tcp  open  ms-wbt-server
5985/tcp  open  http
9389/tcp  open  mc-nmf
49664/tcp open  msrpc
49667/tcp open  msrpc
49668/tcp open  msrpc
54262/tcp open  ncacn_http
54264/tcp open  msrpc
54276/tcp open  msrpc
54290/tcp open  msrpc
54306/tcp open  msrpc
61378/tcp open  msrpc
```

## Notion scan evidence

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
636/tcp   open  ssl/ldap
3268/tcp  open  ldap
3269/tcp  open  ssl/ldap
3389/tcp  open  ms-wbt-server
5985/tcp  open  http
9389/tcp  open  mc-nmf
49664/tcp open  msrpc
49667/tcp open  msrpc
49668/tcp open  msrpc
54262/tcp open  ncacn_http
54264/tcp open  msrpc
54276/tcp open  msrpc
54290/tcp open  msrpc
54306/tcp open  msrpc
61378/tcp open  msrpc
```
