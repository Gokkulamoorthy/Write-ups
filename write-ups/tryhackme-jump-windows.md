---
layout: "room"
title: "Jump Windows"
platform: "TryHackMe"
topic: "Windows network services"
summary: "The desktop capture showed a Windows session. The terminal output separately established SYSTEM access and an objective file."
permalink: "/rooms/tryhackme-jump-windows.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Jump Windows |
| Category | Windows network services |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review HTTP and SMB service exposure and authentication.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
┌──(darkman㉿Man)-[~]
└─$ rustscan -a 10.144.162.109 -- -A
PORT      STATE SERVICE       REASON          VERSION
135/tcp   open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
139/tcp   open  netbios-ssn?  syn-ack ttl 126
445/tcp   open  microsoft-ds? syn-ack ttl 126
3389/tcp  open  ms-wbt-server syn-ack ttl 126 Microsoft Terminal Services
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
5985/tcp  open  http          syn-ack ttl 126 Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
|_http-server-header: Microsoft-HTTPAPI/2.0
|_http-title: Not Found
7680/tcp  open  pando-pub?    syn-ack ttl 126
47001/tcp open  http          syn-ack ttl 126 Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
|_http-title: Not Found
|_http-server-header: Microsoft-HTTPAPI/2.0
49664/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49665/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49666/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49667/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49668/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49670/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49672/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49675/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
```

An interactive desktop does not identify the security context of every process. I used the recorded identity result for that distinction.

### Additional scan output

```text
|_ssl-date: 2026-09-15T16:46:59+00:00; -2s from scanner time.
|   Product_Version: 10.0.17763
|_  System_Time: 2026-09-15T16:46:51+00:00
| Not valid before: 2026-05-10T06:39:22
| Not valid after:  2026-11-09T06:39:22
```

## Enumeration
{: #section-5}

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

### Room images
{: #room-evidence}

![Jump Windows lab desktop](../assets/evidence/tryhackme-jump-windows-71.webp)

## Vulnerability Identification
{: #section-6}

The Windows scan identified RPC, file-sharing and remote-management endpoints. The desktop screenshot establishes an interactive Windows session. A separate directory listing shows a flag file, and the transcript records both SYSTEM identity and flag-format evidence. These observations support different claims: an ordinary desktop session alone would not demonstrate SYSTEM access.

### Windows session · terminal excerpt

```text
whoami
privesc\svcadmin
```

The desktop screenshot shows an interactive session. The account name here identifies which user was running commands at this point.

## Flag Summary
{: #section-11}

The transcript records a SYSTEM identity and a flag-format value. The value is redacted.

## Vulnerability Remediation
{: #section-12}

Require SMB signing where supported, constrain NTLM where feasible and restrict service reachability.

## Key Takeaways
{: #section-14}

Associate each identity check with the process and session that produced it.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
