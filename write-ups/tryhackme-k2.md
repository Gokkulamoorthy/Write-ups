---
layout: "room"
title: "K2"
platform: "TryHackMe"
topic: "Multi-stage lab"
summary: "The ticket confirmation belongs to Base Camp. Later identity records come from a different stage of the room."
permalink: "/rooms/tryhackme-k2.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | K2 |
| Category | Multi-stage lab |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review how exposed services and configuration affect boundaries across lab stages.

## Tools Used
{: #section-3}

- **ffuf** — Review web discovery results
- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
┌──(darkman㉿Man)-[~]
└─$ rustscan -a 10.146.162.32 -- -A
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.7 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 nginx 1.18.0 (Ubuntu)
|_http-server-header: nginx/1.18.0 (Ubuntu)
|_http-title: Dimension by HTML5 UP
| http-methods:
|_  Supported Methods: HEAD GET OPTIONS
PORT      STATE SERVICE       REASON          VERSION
53/tcp    open  domain        syn-ack ttl 126 Simple DNS Plus
88/tcp    open  kerberos-sec  syn-ack ttl 126 Microsoft Windows Kerberos (server time: 2026-08-01 16:02:27Z)
135/tcp   open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
139/tcp   open  netbios-ssn   syn-ack ttl 126 Microsoft Windows netbios-ssn
389/tcp   open  ldap          syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: k2.thm, Site: Default-First-Site-Name)
445/tcp   open  microsoft-ds? syn-ack ttl 126
464/tcp   open  kpasswd5?     syn-ack ttl 126
593/tcp   open  ncacn_http    syn-ack ttl 126 Microsoft Windows RPC over HTTP 1.0
636/tcp   open  tcpwrapped    syn-ack ttl 126
3268/tcp  open  ldap          syn-ack ttl 126 Microsoft Windows Active Directory LDAP (Domain: k2.thm, Site: Default-First-Site-Name)
3269/tcp  open  tcpwrapped    syn-ack ttl 126
3389/tcp  open  ms-wbt-server syn-ack ttl 126 Microsoft Terminal Services
| Public Key type: rsa
| Public Key bits: 2048
| Signature Algorithm: sha256WithRSAEncryption
9389/tcp  open  mc-nmf        syn-ack ttl 126 .NET Message Framing
49668/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49670/tcp open  ncacn_http    syn-ack ttl 126 Microsoft Windows RPC over HTTP 1.0
49671/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49674/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49678/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
49711/tcp open  msrpc         syn-ack ttl 126 Microsoft Windows RPC
```

A successful ticket submission proves the application accepted input. It does not identify the account or host shown in a later session.

### Additional scan output

```text
| Not valid before: 2026-07-31T15:58:23
| Not valid after:  2027-01-30T15:58:23
|   Product_Version: 10.0.17763
|_  System_Time: 2026-08-01T16:03:28+00:00
|_ssl-date: 2026-08-01T16:04:08+00:00; 0s from scanner time.
Service Info: Host: K2SERVER; OS: Windows; CPE: cpe:/o:microsoft:windows
|_clock-skew: mean: 0s, deviation: 0s, median: 0s
Warning: OSScan results may be unreliable because we could not find at least 1 open and 1 closed port
Device type: general purpose
Running (JUST GUESSING): Microsoft Windows 2019|10 (97%)
OS CPE: cpe:/o:microsoft:windows_server_2019 cpe:/o:microsoft:windows_10
OS fingerprint not ideal because: Missing a closed TCP port so results incomplete
Network Distance: 3 hops
| smb2-security-mode:
|   3.1.1:
|_    Message signing enabled and required
| smb2-time:
|   date: 2026-08-01T16:03:30
|_  start_date: N/A
Nmap done: 1 IP address (1 host up) scanned in 119.78 seconds
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 53/tcp | domain | Version not shown |
| 80/tcp | http | nginx 1.18.0 |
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
| 9389/tcp | mc-nmf | Version not shown |
| 49668/tcp | msrpc | Version not shown |
| 49670/tcp | ncacn_http | Version not shown |
| 49671/tcp | msrpc | Version not shown |
| 49674/tcp | msrpc | Version not shown |
| 49678/tcp | msrpc | Version not shown |
| 49711/tcp | msrpc | Version not shown |

- Kerberos identified a directory authentication boundary.
- RPC was reachable. The scan output alone does not establish interface permissions.
- LDAP identified a directory service and prompted an identity and access-control review.
- The scan suggested SMB. The question mark indicates that service identification was tentative.

- The exported SMB scan reports that message signing was required on a scanned endpoint.

### Ticket confirmation
{: #room-evidence}

![K2 ticket form confirming a submission](../assets/evidence/tryhackme-k2-53.webp)

![Ticket Review queue showing multiple submitted tickets](../assets/evidence/tryhackme-k2-54.webp)

## Vulnerability Identification
{: #section-6}

The Base Camp and later-stage notes record different service inventories. The ticket screenshot confirms that the application accepted a submission. The JWT and directory-service material belongs to later identity checks; it cannot establish which host accepted the ticket. The notes contain flag-format evidence, but the extract does not tie every objective to a specific stage.

### Home directory · terminal excerpt

```text
james@k2:~$ ls
admin_site  ticket_site  user.txt
```

Both site directories appeared in the same home directory. Their names helped me relate the terminal session to the two web applications.

### Login banner

```text
james@10.144.138.234's password: PASSWORD
Welcome to Ubuntu 20.04.6 LTS (GNU/Linux 5.4.0-150-generic x86_64)
```

### Application configuration · excerpt

```text
james@k2:~/admin_site$ cat app.py
from flask import Flask, render_template, request, redirect, url_for, session, make_response
from flask_mysqldb import MySQL
import MySQLdb.cursors
import re

app = Flask(__name__)
app.config.update(
        SECRET_KEY=b'[redacted]',
        SESSION_COOKIE_HTTPONLY=True
        )

# MySQL configuration
app.config['MYSQL_HOST'] = '[host]'
app.config['MYSQL_USER'] = '[account]'
app.config['MYSQL_PASSWORD'] = 'PASSWORD'
app.config['MYSQL_DB'] = '[database]'
mysql = MySQL(app)
```

### Session identity

```text
uid=1002(james) gid=1002(james) groups=1002(james),4(adm)
```

### File reads · values withheld

```text
james@k2:~$ cat user.txt
[FLAG REDACTED]

root@k2:~# cat root.txt
[FLAG REDACTED]
```

### Ticket review and session evidence

The browser stored a cookie named `session`. The two HTTP inspector captures show the ticket requests beside the returned HTML. The review queue is the clearest evidence that the tickets reached the application. I kept the cookie value out of the transcript.

## Flag Summary
{: #section-11}

Flag-format evidence and user/root references appear in the source. The file contents are redacted.

## Vulnerability Remediation
{: #section-12}

Restrict service reachability, protect database configuration and review account permissions by stage.

## Key Takeaways
{: #section-14}

Label every capture by stage so evidence from different hosts stays distinct.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
