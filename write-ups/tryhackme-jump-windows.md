# Jump Windows — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

The Windows scan identified RPC, file-sharing and remote-management endpoints. The desktop screenshot establishes an interactive Windows session. A separate directory listing shows a flag file, and the transcript records both SYSTEM identity and flag-format evidence. These observations support different claims: an ordinary desktop session alone would not demonstrate SYSTEM access.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Jump Windows |
| Category | Windows network services |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review HTTP and SMB service exposure and authentication.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

## 4. Reconnaissance

### Enumeration

The recorded Windows scan includes RPC, SMB-related ports, Remote Desktop, and HTTP endpoints. This helps distinguish management services from application-facing endpoints.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
135/tcp      msrpc                
139/tcp      netbios-ssn?         
445/tcp      microsoft-ds?        
3389/tcp     ms-wbt-server        
5985/tcp     http                 Microsoft HTTPAPI httpd 2.0
7680/tcp     pando-pub?           
47001/tcp    http                 Microsoft HTTPAPI httpd 2.0
49664/tcp    msrpc                
49665/tcp    msrpc                
49666/tcp    msrpc                
49667/tcp    msrpc                
49668/tcp    msrpc                
49670/tcp    msrpc                
49672/tcp    msrpc                
49675/tcp    msrpc                
```

**Observation** 15 distinct open port/protocol entries were recorded.

**Analysis** Review HTTP and SMB service exposure and authentication. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 135/tcp | msrpc | Version not shown |
| 139/tcp | netbios-ssn? | Version not shown |
| 445/tcp | microsoft-ds? | Version not shown |
| 3389/tcp | ms-wbt-server | Version not shown |
| 5985/tcp | http | Microsoft HTTPAPI httpd 2.0 |
| 7680/tcp | pando-pub? | Version not shown |
| 47001/tcp | http | Microsoft HTTPAPI httpd 2.0 |
| 49664/tcp | msrpc | Version not shown |
| 49665/tcp | msrpc | Version not shown |
| 49666/tcp | msrpc | Version not shown |
| 49667/tcp | msrpc | Version not shown |
| 49668/tcp | msrpc | Version not shown |
| 49670/tcp | msrpc | Version not shown |
| 49672/tcp | msrpc | Version not shown |
| 49675/tcp | msrpc | Version not shown |


- RPC was reachable. The scan output alone does not establish interface permissions.
- The scan suggested SMB. The question mark indicates that service identification was tentative.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The notes discuss SMB and NTLM. Review authentication and signing controls alongside network exposure.

The notes mention NTLM and SMB. Signing, authentication policy and network reachability shape exposure.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### Identity evidence

- The exported transcript references the Windows SYSTEM security principal.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The transcript records a SYSTEM identity and a flag-format value. The value is redacted.

## 12. Vulnerability Remediation

Require SMB signing where supported, constrain NTLM where feasible and restrict service reachability.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Windows network services should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Jump Windows. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT      STATE SERVICE       REASON          VERSION
135/tcp   open  msrpc
139/tcp   open  netbios-ssn?  syn-ack ttl 126
445/tcp   open  microsoft-ds? syn-ack ttl 126
3389/tcp  open  ms-wbt-server
5985/tcp  open  http
7680/tcp  open  pando-pub?    syn-ack ttl 126
47001/tcp open  http
49664/tcp open  msrpc
49665/tcp open  msrpc
49666/tcp open  msrpc
49667/tcp open  msrpc
49668/tcp open  msrpc
49670/tcp open  msrpc
49672/tcp open  msrpc
49675/tcp open  msrpc
```

## Room images

![Jump Windows lab desktop](../assets/evidence/tryhackme-jump-windows-71.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.144.162.109 -- -A
```

Service observations in source order.

```text
135/tcp   open  msrpc
139/tcp   open  netbios-ssn?
445/tcp   open  microsoft-ds?
3389/tcp  open  ms-wbt-server
5985/tcp  open  http
7680/tcp  open  pando-pub?
47001/tcp open  http
49664/tcp open  msrpc
49665/tcp open  msrpc
49666/tcp open  msrpc
49667/tcp open  msrpc
49668/tcp open  msrpc
49670/tcp open  msrpc
49672/tcp open  msrpc
49675/tcp open  msrpc
```
