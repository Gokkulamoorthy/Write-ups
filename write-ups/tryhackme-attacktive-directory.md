---
layout: "room"
title: "Attacktive Directory"
platform: "TryHackMe"
topic: "Active Directory authentication"
summary: "The directory services put Kerberos in context. The account settings explained why authentication behavior differed between users."
permalink: "/rooms/tryhackme-attacktive-directory.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Attacktive Directory |
| Category | Active Directory authentication |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review directory services and Kerberos account settings.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

<a id="room-evidence"></a>
<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

The original notes use a typographic dash. This block preserves that transcription.

**Service scan · command and selected output**

```text
rustscan -a <IP> — -A
PORT      STATE SERVICE       REASON          VERSION
53/tcp    open  domain        syn-ack ttl 126 Simple DNS Plus
80/tcp    open  http          syn-ack ttl 126 Microsoft IIS httpd 10.0
| http-methods:
|   Supported Methods: OPTIONS TRACE GET HEAD POST
|_http-title: IIS Windows Server
|_http-server-header: Microsoft-IIS/10.0
88/tcp    open  kerberos-sec  syn-ack ttl 126 Microsoft Windows Kerberos (server time: 2026-04-16 15:35:34Z)
135/tcp   open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
139/tcp   open  netbios-ssn   syn-ack ttl 126 Microsoft Windows netbios-ssn
389/tcp   open  ldap          syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: spookysec.local, Site: Default-First-Site-Name)
445/tcp   open  microsoft-ds? syn-ack ttl 126
464/tcp   open  kpasswd5?     syn-ack ttl 126
593/tcp   open  ncacn_http    syn-ack ttl 126 Microsoft Windows RPC over HTTP 1.0
636/tcp   open  tcpwrapped    syn-ack ttl 126
3268/tcp  open  ldap          syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: spookysec.local, Site: Default-First-Site-Name)
3269/tcp  open  tcpwrapped    syn-ack ttl 126
3389/tcp  open  ms-wbt-server syn-ack ttl 126 Microsoft Terminal Services
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
5985/tcp  open  http          syn-ack ttl 126 Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
|_http-server-header: Microsoft-HTTPAPI/2.0
|_http-title: Not Found
9389/tcp  open  mc-nmf        syn-ack ttl 126 .NET Message Framing
47001/tcp open  http          syn-ack ttl 126 Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
|_http-title: Not Found
|_http-server-header: Microsoft-HTTPAPI/2.0
49664/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49665/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49667/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49668/tcp open  ncacn_http    syn-ack ttl 126 Microsoft Windows RPC over HTTP 1.0
49669/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49671/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49673/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49677/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49685/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49695/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
```

The scan showed several directory endpoints. An open Kerberos port alone says nothing about an individual account’s preauthentication policy.

### Additional scan output

```text
|_ssl-date: 2026-04-16T15:36:50+00:00; -1s from scanner time.
| Not valid before: 2026-04-15T15:31:24
| Not valid after:  2026-10-15T15:31:24
| rdp-ntlm-info:
|   Target_Name: THM-AD
|   NetBIOS_Domain_Name: THM-AD
|   NetBIOS_Computer_Name: ATTACKTIVEDIREC
|   DNS_Domain_Name: spookysec.local
|   DNS_Computer_Name: AttacktiveDirectory.spookysec.local
|   Product_Version: 10.0.17763
|_  System_Time: 2026-04-16T15:36:41+00:00
```

## Enumeration
{: #section-5}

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

- Kerberos identified a directory authentication boundary.
- RPC was reachable. The scan output alone does not establish interface permissions.
- LDAP identified a directory service and prompted an identity and access-control review.
- The scan suggested SMB. The question mark indicates that service identification was tentative.

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The notes discuss Kerberos preauthentication and later Windows access. Account settings and management permissions determine the impact beyond service exposure.

The notes discuss accounts without Kerberos preauthentication. Such configurations make certain account secrets more exposed to offline guessing.

### Desktop listing · terminal excerpt

```text
*Evil-WinRM* PS C:\Users> ls svc-admin/Desktop


    Directory: C:\Users\svc-admin\Desktop


Mode                LastWriteTime         Length Name
----                -------------         ------ ----
-a----         4/4/2020  12:18 PM             28 user.txt.txt
```

The double extension in user.txt.txt appears in the original listing. The 28-byte entry confirms the file existed without revealing its contents.

### File reads · values withheld

```text
*Evil-WinRM* PS C:\Users> Get-Content -Path  svc-admin/Desktop/user.txt.txt
[FLAG REDACTED]

*Evil-WinRM* PS C:\Users> Get-Content -Path Administrator/Desktop/root.txt
[FLAG REDACTED]
```

## Flag Summary
{: #section-11}

Both file reads returned values. The transcript does not show the submission results.

## Vulnerability Remediation
{: #section-12}

Require Kerberos preauthentication where supported, use strong account secrets, and monitor authentication events.

## Key Takeaways
{: #section-14}

Review account exceptions alongside directory privileges and remote access rights.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
