---
layout: "room"
title: "MaritiniAD"
platform: "Hack Smarter"
topic: "Directory and management services"
summary: "A readable SMB share exposed cleartext credentials. The Windows desktop later showed an administrator session, and the domain checks confirmed wider access."
permalink: "/rooms/hack-smarter-maritiniad.html"
---

**On this page**

* Contents
{:toc .toc}

## Enumeration
{: #section-4}

The transcript below includes selected commands and output. Passwords, account lists, credential-attack commands and directory dumps are omitted.

### Rustscan
{: #notion-scan}

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/MaritiniAD]
└─$ rustscan -a 10.0.31.33 -- -A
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
| rdp-ntlm-info:
|   Target_Name: DRY
|   NetBIOS_Domain_Name: DRY
|   NetBIOS_Computer_Name: DC01
|   DNS_Domain_Name: DRY.MARTINI.BARS
|   DNS_Computer_Name: DC01.DRY.MARTINI.BARS
|   Product_Version: 10.0.26100
|_  System_Time: 2026-09-19T14:07:39+00:00
|_ssl-date: TLS randomness does not represent time
| ssl-cert: Subject: commonName=DC01.DRY.MARTINI.BARS
| Issuer: commonName=DC01.DRY.MARTINI.BARS
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
| Not valid before: 2026-09-18T13:48:49
| Not valid after:  2027-03-20T13:48:49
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

I mapped the discovered domain name to my local `/etc/hosts` file to ensure proper DNS resolution during the attack.

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/MaritiniAD]
└─$ cat /etc/hosts
#Hack Smater
10.0.31.33 DRY.MARTINI.BARS
```

## Initial Access
{: #section-7}

### SMB Enumeration (Null Session)

I used NetExec (`nxc`) to test for null session authentication against the Domain Controller, which was successful.

Listing the SMB shares revealed a non-default share named `notes`.

```text
smb: \> dir
  notes.txt                           A      129  Sat Jan 17 11:38:47 2026
```

I accessed the `notes` share via `smbclient` using a null session and downloaded a text file found inside.

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/MaritiniAD]
└─$ cat notes.txt
[Cleartext credentials redacted]
```

The text file contained cleartext credentials. I confirmed that the account had SMB access.

## Domain Enumeration & Lateral Movement
{: #section-8}

The directory results showed users and groups.

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/MaritiniAD]
└─$ cat user.txt
[Account list redacted]
```

The service-account review revealed password reuse across accounts, including one with administrative access.

I established a Remote Desktop session using the compromised account.

![Windows Settings shows Administrator under Accounts, Your info, in the MaritiniAD lab.](../assets/evidence/hack-smarter-maritiniad-desktop.webp)
{: #room-evidence}

## Privilege Escalation
{: #section-9}

The Windows account screen confirmed local administrator access. The PowerShell history also contained Domain Admin credentials. I verified the Domain Admin credentials via NetExec.

## Domain Compromise

The final output showed that directory replication exposed password hashes for domain accounts. I’ve omitted the account secrets and hash values.

## Flag Summary
{: #section-11}

The write-up records domain compromise. It does not record a separate flag submission.
