---
layout: "room"
title: "Daily Bugle"
platform: "TryHackMe"
topic: "Joomla and database security"
summary: "The homepage identified Joomla. I needed separate evidence for the database finding and for the later root session."
permalink: "/rooms/tryhackme-daily-bugle.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Daily Bugle |
| Category | Joomla and database security |
| Target | Authorized lab environment |

![Daily Bugle room artwork](../assets/evidence/tryhackme-daily-bugle-6.webp)
{: #room-evidence}

## Objective
{: #section-2}

Review the web stack and the consequences of database exposure.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

The original notes use a typographic dash. This block preserves that transcription.

**Service scan · command and selected output**

```text
rustscan -a <IP> — -A
PORT     STATE SERVICE REASON         VERSION
22/tcp   open  ssh     syn-ack ttl 62 OpenSSH 7.4 (protocol 2.0)
80/tcp   open  http    syn-ack ttl 62 Apache httpd 2.4.6 ((CentOS) PHP/5.6.40)
|_http-server-header: Apache/2.4.6 (CentOS) PHP/5.6.40
|_http-title: Home
| http-methods:
|_  Supported Methods: GET HEAD POST OPTIONS
3306/tcp open  mysql   syn-ack ttl 62 MariaDB 10.3.23 or earlier (unauthorized)
```

The initial version check was inconclusive. The notes identify Joomla 3.7.0 separately, and the final identity output records root access.

### Additional scan output

```text
|_http-generator: Joomla! - Open Source Content Management
| http-robots.txt: 15 disallowed entries
```

## Enumeration
{: #section-5}

While analyzing the web server's robots.txt, I confirmed the site was using the Joomla Content Management System.

I initially attempted to use joomscan to find the exact Joomla version, but the tool failed to detect the target properly. Instead, I manually navigated through the discovered directories and found the joomla.xml manifest file, which leaked the exact version: 3.7.0.

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 7.4 |
| 80/tcp | http | Apache httpd 2.4.6 |
| 3306/tcp | mysql | Version not shown |

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The notes identify Joomla SQL injection under CVE-2017-8917 and later record a local permission review. Database exposure and host escalation are separate findings.

The notes identify Joomla SQL injection under CVE-2017-8917. A database query boundary failure can expose application data.

I obtained a shell as the `apache` web user.

### Home directory · terminal excerpt

```text
jjameson@spider.thm's password: PASSWORD
Last login: Mon Dec 16 05:14:55 2019 from netwars
[jjameson@dailybugle ~]$ ls
user.txt
```

The prompt places this listing in the user’s home directory. I kept it separate from the later root identity check.

### Final identity recorded in the lab

```text
sh-4.2# id    id
id
uid=0(root) gid=0(root) groups=0(root)
```

### Directory listing and corrected path

```text
sh-4.2# ls
ls
user.txt
sh-4.2# cat /toot/root.txt
cat /toot/root.txt
cat: /toot/root.txt: No such file or directory
sh-4.2# cat /root/root.txt
cat /root/root.txt
[FLAG REDACTED]
```

### What the template preview showed

I opened Template Preview in the site editor. The preview window was blank. The later terminal output is where I could establish the identity of the web process. The empty preview by itself gave me no confirmation of that identity.

## Flag Summary
{: #section-11}

The transcript records root identity and references user and root objectives. No flag values are published.

## Vulnerability Remediation
{: #section-12}

Upgrade Joomla, review credential exposure, and enforce least privilege for application database accounts.

## Key Takeaways
{: #section-14}

An application finding describes database exposure. A system identity check establishes the later host impact.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
