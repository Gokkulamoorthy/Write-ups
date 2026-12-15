---
layout: "room"
title: "RootMe"
platform: "TryHackMe"
topic: "Upload handling and local privileges"
summary: "The application accepted an upload. The later identity output shows why file handling and local permissions both mattered."
permalink: "/rooms/tryhackme-rootme.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | RootMe |
| Category | Upload handling and local privileges |
| Target | Authorized lab environment |

![RootMe terminal artwork](../assets/evidence/tryhackme-rootme-4.webp)

## Objective
{: #section-2}

Assess whether uploads and elevated executables preserve privilege boundaries.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/Rootme]
└─$ rustscan -a 10.48.181.103 -- -A
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.13 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.41 ((Ubuntu))
|_http-title: HackIT - Home
| http-methods:
|_  Supported Methods: GET HEAD POST OPTIONS
|_http-server-header: Apache/2.4.41 (Ubuntu)
```

The green upload confirmation establishes storage. The session evidence is what establishes execution, and the final identity check establishes root access.

### Cookie attributes

```text
| http-cookie-flags:
|   /:
|     PHPSESSID:
|_      httponly flag not set
```

## Enumeration
{: #section-5}

While analyzing the directories, I discovered that /panel/ contains a file upload function, and /uploads/ is where those files are stored and executed.

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 80/tcp | http | Apache httpd 2.4.41 |

### Upload confirmation
{: #room-evidence}

![RootMe lab upload form confirming a successful upload](../assets/evidence/tryhackme-rootme-43.webp)

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The initial finding crossed the upload-to-execution boundary. Local review then identified an improperly privileged executable as a separate weakness.

An upload feature can create code execution risk when storage and execution are combined. Elevated file permissions increase local impact.

### Shell startup messages

```text
bash: cannot set terminal process group (783): Inappropriate ioctl for device
bash: no job control in this shell
www-data@ip-10-48-181-103:
```

The session had no job control. The later permissions check showed the SUID bit on the Python 2.7 binary.

### Effective user ID · terminal excerpt

```text
# id
uid=33(www-data) gid=33(www-data) euid=0(root) groups=33(www-data)
```

The real UID was still 33 while the effective UID was 0. I compared these values with the next identity check to distinguish the two sessions.

### Final identity recorded in the lab

```text
# id
uid=0(root) gid=33(www-data) groups=33(www-data)
```

### File reads · values withheld

```text
www-data@ip-10-48-181-103: cat /var/www/user.txt
cat /var/www/user.txt
[FLAG REDACTED]

# cat root/root.txt
[FLAG REDACTED]
```

## Flag Summary
{: #section-11}

The transcript records UID 0 and contains a flag-format value. The value is redacted.

## Vulnerability Remediation
{: #section-12}

Store uploads outside executable paths and review SUID assignments against an approved baseline.

## Key Takeaways
{: #section-14}

Separate file storage from executable content and review elevated programs independently.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
