---
layout: "room"
title: "MaritiniAD"
platform: "Hack Smarter"
topic: "Directory and management services"
summary: "A readable SMB share exposed notes. The directory evidence then raised a separate question about delegated privileges."
permalink: "/rooms/hack-smarter-maritiniad.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | Hack Smarter |
| Room | MaritiniAD |
| Category | Directory and management services |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review directory, file-sharing and remote management exposure.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

<a id="room-evidence"></a>
<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Recorded command**

```text
rustscan -a <IP> — -A
rustscan -a 10.0.31.33 -- -A
```

The original notes use a typographic dash. This block preserves that transcription.

**Selected scan output**

```text
PORT      STATE SERVICE       REASON          VERSION
53/tcp    open  domain        syn-ack ttl 126 Simple DNS Plus
88/tcp    open  kerberos-sec  syn-ack ttl 126 Microsoft Windows Kerberos (server time: 2026-09-19 14:06:37Z)
135/tcp   open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
139/tcp   open  netbios-ssn   syn-ack ttl 126 Microsoft Windows netbios-ssn
389/tcp   open  ldap          syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: DRY.MARTINI.BARS, Site: Default-First-Site-Name)
445/tcp   open  microsoft-ds? syn-ack ttl 126
464/tcp   open  kpasswd5?     syn-ack ttl 126
593/tcp   open  ncacn_http    syn-ack ttl 126 Microsoft Windows RPC over HTTP 1.0
636/tcp   open  tcpwrapped    syn-ack ttl 126
3268/tcp  open  ldap          syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: DRY.MARTINI.BARS, Site: Default-First-Site-Name)
3269/tcp  open  tcpwrapped    syn-ack ttl 126
3389/tcp  open  ms-wbt-server syn-ack ttl 126
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
5985/tcp  open  http          syn-ack ttl 126 Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
|_http-server-header: Microsoft-HTTPAPI/2.0
|_http-title: Not Found
9389/tcp  open  mc-nmf        syn-ack ttl 126 .NET Message Framing
49664/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49666/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49670/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49672/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49677/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49678/tcp open  ncacn_http    syn-ack ttl 126 Microsoft Windows RPC over HTTP 1.0
49697/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49709/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49926/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
```

Share access, directory authentication and management rights apply to different resources. I kept their evidence distinct.

## Enumeration
{: #section-5}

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

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The source discusses service-account authentication and delegated access. These describe different privilege boundaries from the initial host finding.

The notes discuss Kerberos, LDAP, SMB and WinRM. Each exposes a distinct identity or management boundary.

## Flag Summary
{: #section-11}

A user objective is referenced in the source. The published evidence does not independently confirm capture.

## Vulnerability Remediation
{: #section-12}

Audit delegated privileges, constrain WinRM, enforce appropriate SMB protections and review LDAP access policy.

## Key Takeaways
{: #section-14}

Review guest access to shared documents and limit service-account delegation.

## References
{: #section-15}

Source: Hack Smarter room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
