---
layout: "room"
title: "Support"
platform: "TryHackMe"
topic: "Web and remote administration"
summary: "A helpdesk user could see an admin link. A later confirmation banner provided stronger evidence of administrative access."
permalink: "/rooms/tryhackme-support.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Support |
| Category | Web and remote administration |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Map the services described in the lab notes and review access controls.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **gobuster** — Review web directory discovery
- **ffuf** — Review web discovery results

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/support]
└─$ rustscan -a 10.49.155.55 -- -A
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 9.6p1 Ubuntu 3ubuntu13.11 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.58 ((Ubuntu))
| http-methods:
|_  Supported Methods: GET HEAD POST OPTIONS
|_http-server-header: Apache/2.4.58 (Ubuntu)
|_http-title: Support Operations Panel
```

The first dashboard exposed the link. Only the later confirmation showed that the application had accepted the administrator session.

### Cookie attributes

```text
| http-cookie-flags:
|   /:
|     PHPSESSID:
|_      httponly flag not set
```

## Enumeration
{: #section-5}

### Directory responses

```text
includes             (Status: 301) [Size: 317] [--> http://support.local/includes/]
js                   (Status: 301) [Size: 311] [--> http://support.local/js/]
layout               (Status: 301) [Size: 315] [--> http://support.local/layout/]
server-status        (Status: 403) [Size: 278]
skins                (Status: 301) [Size: 314] [--> http://support.local/skins/]
```

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 9.6p1 |
| 80/tcp | http | Apache httpd 2.4.58 |

### Helpdesk dashboard
{: #room-evidence}

![Helpdesk dashboard showing the IT Admin Panel link before administrative access was confirmed](../assets/evidence/tryhackme-support-dashboard.webp)

![Support profile response showing administrator access enabled and two-factor authentication disabled](../assets/evidence/tryhackme-support-67.webp)

## Vulnerability Identification
{: #section-6}

The investigation moved from SSH and HTTP discovery into the helpdesk application. The screenshots distinguish an ordinary helpdesk screen, a visible admin-panel entry, and a later administrative-access confirmation. Those are three different observations: seeing a link alone does not prove access. The source records a flag-format value, which is redacted.

### Local file listing · terminal excerpt

```text
$ cd ubuntu
$ ls
user.txt
$ cat user.txt
[FLAG REDACTED]
```

The listing showed user.txt after the directory change. The filename alone says nothing about whether a submission was accepted.

### What changed on the dashboard

```text
Welcome, Helpdesk User
Ticket management system
```

The IT Admin Panel link appeared while the greeting still identified a helpdesk user. I recorded the later confirmation separately.

```text
Administrator Access Confirmed
You have successfully authenticated as an administrator
[FLAG REDACTED]
```

## Flag Summary
{: #section-11}

The dashboard confirms administrator access and displays the admin flag. Its value is redacted.

## Vulnerability Remediation
{: #section-12}

Restrict administration, harden authentication and review service logs for unusual access.

## Key Takeaways
{: #section-14}

Enforce authorization on every privileged action, including requests made outside the dashboard.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
