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
| rdp-ntlm-info:
|   Target_Name: PRIVESC
|   NetBIOS_Domain_Name: PRIVESC
|   NetBIOS_Computer_Name: PRIVESC
|   DNS_Domain_Name: privesc
|   DNS_Computer_Name: privesc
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

### Windows desktop
{: #room-evidence}

![Jump Windows lab desktop](../assets/evidence/tryhackme-jump-windows-71.webp)

## Vulnerability Identification
{: #section-6}

The Windows scan identified RPC, file-sharing and remote-management endpoints. The desktop screenshot establishes an interactive Windows session. A separate directory listing shows a flag file, and the transcript records both SYSTEM identity and flag-format evidence. These observations support different claims: an ordinary desktop session alone would not demonstrate SYSTEM access.

### SMB client and welcome file

```text
smb: \> ls
  .                                   D        0  Mon May 11 02:40:51 2026
  ..                                  D        0  Mon May 11 02:40:51 2026
  welcome.txt                         A      177  Mon May 11 02:40:50 2026

                7863807 blocks of size 4096. 3610650 blocks available
smb: \> type welcome.txt
type: command not found
smb: \> get
get <filename> [localname]
smb: \> get welcome.txt
getting file \welcome.txt of size 177 as welcome.txt (0.2 KiloBytes/sec) (average 0.2 KiloBytes/sec)
smb: \> ?

┌──(darkman㉿Man)-[~]
└─$ cat welcome.txt
Welcome to CORP-NET.

New employee default credentials
================================
Username : [account]
Password : PASSWORD
```

### Windows session · terminal excerpt

```text
C:\Windows\system32>whoami
whoami
privesc\svcadmin
```

The desktop screenshot shows an interactive session. The account name here identifies which user was running commands at this point.

### Desktop listings and file reads

```text
C:\Users\thmuser\Desktop>dir
 Volume in drive C has no label.
 Volume Serial Number is [redacted]

 Directory of C:\Users\thmuser\Desktop

05/11/2026  06:41 AM    <DIR>          .
05/11/2026  06:41 AM    <DIR>          ..
05/11/2026  06:41 AM                27 flag1.txt
               1 File(s)             27 bytes
               2 Dir(s)  14,613,925,888 bytes free

C:\Users\thmuser\Desktop>type flag1.txt
[FLAG REDACTED]

C:\Users\notadmin\Desktop>type flag2.txt
[FLAG REDACTED]

C:\Users\svcadmin\Desktop>dir
dir
 Volume in drive C has no label.
 Volume Serial Number is [redacted]

 Directory of C:\Users\svcadmin\Desktop

05/11/2026  06:41 AM    <DIR>          .
05/11/2026  06:41 AM    <DIR>          ..
05/11/2026  06:41 AM                28 flag3.txt
               1 File(s)             28 bytes
               2 Dir(s)  14,707,757,056 bytes free

C:\Users\svcadmin\Desktop>type flag3.txt
type flag3.txt
[FLAG REDACTED]

C:\>type flag4.txt
type flag4.txt
[FLAG REDACTED]
```

### Additional Windows directory listings

```text
C:\Users\thmuser.PRIVESC\Documents>dir
 Volume in drive C has no label.

 Directory of C:\Users\thmuser.PRIVESC\Documents

09/17/2026  05:06 AM    <DIR>          .
09/17/2026  05:06 AM    <DIR>          ..
09/17/2026  05:07 AM            39,529 win.bat
               1 File(s)         39,529 bytes
               2 Dir(s)  14,609,739,776 bytes free

C:\Windows\THMSVC>dir
 Volume in drive C has no label.

 Directory of C:\Windows\THMSVC

05/11/2026  06:41 AM    <DIR>          .
05/11/2026  06:41 AM    <DIR>          ..
09/17/2026  04:57 PM             7,680 svc.exe
               1 File(s)          7,680 bytes
               2 Dir(s)  14,708,047,872 bytes free
```

### Desktop and registry evidence

The desktop listing recorded a 27-byte file named `flag1.txt`. The registry report separately listed a default username, a stored password and a last-used username. Storing a reusable password on the machine exposed it to anyone able to read that value. The SYSTEM identity came from the terminal check above.

## Flag Summary
{: #section-11}

The transcript records four file reads and a SYSTEM identity. Flag values are redacted.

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
