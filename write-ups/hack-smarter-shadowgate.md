---
layout: "room"
title: "ShadowGate"
platform: "Hack Smarter"
topic: "Active Directory Certificate Services"
summary: "The certificate enrollment finding depends on how the endpoint authenticates a request. The port list alone could only identify the surrounding directory services."
permalink: "/rooms/hack-smarter-shadowgate.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | Hack Smarter |
| Room | ShadowGate |
| Category | Active Directory Certificate Services |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review certificate enrollment as a directory identity boundary.

## Tools Used
{: #section-3}

The export includes service results without a scanner invocation.

<a id="room-evidence"></a>
<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · output excerpt**

```text
PORT      STATE SERVICE       REASON          VERSION
53/tcp    open  domain        syn-ack ttl 126 Simple DNS Plus
80/tcp    open  http          syn-ack ttl 126 Microsoft IIS httpd 10.0
| http-methods:
|   Supported Methods: OPTIONS TRACE GET HEAD POST
|_http-title: IIS Windows Server
|_http-server-header: Microsoft-IIS/10.0
88/tcp    open  kerberos-sec  syn-ack ttl 126 Microsoft Windows Kerberos (server time: 2026-09-20 10:28:47Z)
135/tcp   open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
139/tcp   open  netbios-ssn   syn-ack ttl 126 Microsoft Windows netbios-ssn
389/tcp   open  ldap          syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: shadow.gate, Site: Default-First-Site-Name)
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
445/tcp   open  microsoft-ds? syn-ack ttl 126
464/tcp   open  kpasswd5?     syn-ack ttl 126
593/tcp   open  ncacn_http    syn-ack ttl 126 Microsoft Windows RPC over HTTP 1.0
636/tcp   open  ssl/ldap      syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: shadow.gate, Site: Default-First-Site-Name)
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
3268/tcp  open  ldap          syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: shadow.gate, Site: Default-First-Site-Name)
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
3269/tcp  open  ssl/ldap      syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: shadow.gate, Site: Default-First-Site-Name)
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
3389/tcp  open  ms-wbt-server syn-ack ttl 126 Microsoft Terminal Services
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
5985/tcp  open  http          syn-ack ttl 126 Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
|_http-title: Not Found
|_http-server-header: Microsoft-HTTPAPI/2.0
9389/tcp  open  mc-nmf        syn-ack ttl 126 .NET Message Framing
49664/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49667/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49668/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
54262/tcp open  ncacn_http    syn-ack ttl 126 Microsoft Windows RPC over HTTP 1.0
54264/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
54276/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
54290/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
54306/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
61378/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
```

The service inventory established the Active Directory context. The notes identify ESC8, while the port data cannot establish individual enrollment settings.

### Additional scan output

```text
| Not valid before: 2026-01-15T01:10:24
| Not valid after:  2027-01-15T01:10:24
|_ssl-date: TLS randomness does not represent time
|_ssl-date: 2026-09-20T10:30:38+00:00; 0s from scanner time.
| Not valid before: 2026-09-19T10:21:19
| Not valid after:  2027-03-21T10:21:19
| rdp-ntlm-info:
|   Target_Name: SHADOW
|   NetBIOS_Domain_Name: SHADOW
|   NetBIOS_Computer_Name: DC01
|   DNS_Domain_Name: shadow.gate
|   DNS_Computer_Name: DC01.shadow.gate
|   Product_Version: 10.0.20348
|_  System_Time: 2026-09-20T10:30:01+00:00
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

- Kerberos identified a directory authentication boundary.
- RPC was reachable. The scan output alone does not establish interface permissions.
- LDAP identified a directory service and prompted an identity and access-control review.
- The scan suggested SMB. The question mark indicates that service identification was tentative.

## Vulnerability Identification
{: #section-6}

The recorded DNS, Kerberos, LDAP, SMB and HTTP services placed the web server in a directory authentication environment. The notes identify ESC8 in certificate enrollment. The meaningful assessment question was whether the enrollment endpoint protected the identity requesting a certificate. The service inventory and the noted enrollment weakness support a configuration review; the public extract does not confirm a final flag capture.

### Certificate share listing

```text
smb: \> dir
  .                                   D        0  Sun Sep 20 06:21:57 2026
  ..                                  D        0  Sun Jan 11 22:00:58 2026
  DC01.shadow.gate_shadow-DC01-CA.crt      A      877  Sun Jan 11 22:00:31 2026
  nsrev_shadow-DC01-CA.asp            A      323  Sun Jan 11 22:00:58 2026
  shadow-DC01-CA+.crl                 A      725  Sun Sep 20 06:21:57 2026
  shadow-DC01-CA.crl                  A      914  Sun Sep 20 06:21:57 2026

                7863807 blocks of size 4096. 3009999 blocks available
```

### Windows session · terminal excerpt

```text
*Evil-WinRM* PS C:\Users\Administrator\Documents> whoami
shadow\administrator
```

The working directory suggested an administrator profile. I used the account name returned by whoami to confirm which identity owned the session.

## Flag Summary
{: #section-11}

The source identifies the enrollment finding. A separate flag result is not established by this extract.

## Vulnerability Remediation
{: #section-12}

Disable unnecessary enrollment endpoints, enforce HTTPS and Extended Protection for Authentication where applicable, and review NTLM policy.

## Key Takeaways
{: #section-14}

Verify the enrollment endpoint’s authentication policy and certificate issuance records together.

## References
{: #section-15}

Source: Hack Smarter room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
