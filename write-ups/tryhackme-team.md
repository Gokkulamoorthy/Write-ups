---
layout: "room"
title: "Team"
platform: "TryHackMe"
topic: "File access and task permissions"
summary: "A default Apache page initially hid the role of the development site. Later evidence tied file access and scheduled jobs to different accounts."
permalink: "/rooms/tryhackme-team.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Team |
| Category | File access and task permissions |
| Target | Authorized lab environment |

![Team room artwork](../assets/evidence/tryhackme-team-3.webp)
{: #room-evidence}

## Objective
{: #section-2}

Assess web file handling and the privileges of scheduled tasks.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery
- **ffuf** — Review web discovery results

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

The original notes use a typographic dash. This block preserves that transcription.

**Service scan · command and selected output**

```text
rustscan -a <IP> — -A
PORT   STATE SERVICE REASON         VERSION
21/tcp open  ftp     syn-ack ttl 62 vsftpd 3.0.5
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.13 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.41 ((Ubuntu))
|_http-server-header: Apache/2.4.41 (Ubuntu)
|_http-title: Apache2 Ubuntu Default Page: It works! If you see this add 'te...
| http-methods:
|_  Supported Methods: OPTIONS HEAD GET POST
```

The default page and the development site responded to different hostnames. That explained why a single landing page gave an incomplete picture.

## Enumeration
{: #section-5}

The dev page shows a page= parameter that looks like Local File Inclusion(LFI)

I gained access as Gyles. Now I need to check Gyles's group permissions to see what files or directories I have access to.

| Port | Service | Version |
| --- | --- | --- |
| 21/tcp | ftp | vsftpd 3.0.5 |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 80/tcp | http | Apache httpd 2.4.41 |

- File-transfer access and permissions were relevant to the room’s exposed storage.

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

Local file inclusion was a separate file-access finding. The later review of scheduled execution focused on who could modify privileged dependencies.

The notes identify local file inclusion and discuss privileged jobs. File access and task integrity require separate controls.

### Group membership · terminal excerpt

```text
whoami
gyles

gyles@ip-10-48-131-48:/$ id
uid=1001(gyles) gid=1001(gyles) groups=1001(gyles),108(lxd),1003(editors),1004(admin)
```

The account had UID 1001. I recorded the supplementary groups because a file can grant access through group permissions even when another user owns it.

### File reads · values withheld

```text
root@ip-10-48-131-48:~# cat /root/root.txt
cat /root/root.txt
[FLAG REDACTED]
```

## Flag Summary
{: #section-11}

User and root objectives appear in the notes, along with a redacted flag-format match. The extract does not associate that match with both objectives.

## Vulnerability Remediation
{: #section-12}

Allowlist application file identifiers and remove untrusted write access from privileged jobs and their parent directories.

## Key Takeaways
{: #section-14}

Check which account owns a job and who can edit each file it uses.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
