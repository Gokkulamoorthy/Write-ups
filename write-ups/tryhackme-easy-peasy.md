---
layout: "room"
title: "Easy Peasy"
platform: "TryHackMe"
topic: "Web exposure and scheduled jobs"
summary: "Two web servers responded on different ports. The nginx and Apache titles helped me keep their clues separate."
permalink: "/rooms/tryhackme-easy-peasy.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Easy Peasy |
| Category | Web exposure and scheduled jobs |
| Target | Authorized lab environment |

![Easy Peasy room artwork](../assets/evidence/tryhackme-easy-peasy-10.webp)
{: #room-evidence}

## Objective
{: #section-2}

Review the web service and integrity of scheduled execution.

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
┌──(darkman㉿Man)-[~]
└─$ rustscan -a 10.48.154.153 -- -A
PORT      STATE SERVICE REASON         VERSION
80/tcp    open  http    syn-ack ttl 62 nginx 1.16.1
|_http-title: Welcome to nginx!
| http-methods:
|_  Supported Methods: GET HEAD
|_http-server-header: nginx/1.16.1
6498/tcp  open  ssh     syn-ack ttl 62 OpenSSH 7.6p1 Ubuntu 4ubuntu0.3 (Ubuntu Linux; protocol 2.0)
65524/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.43 ((Ubuntu))
| http-methods:
|_  Supported Methods: GET POST OPTIONS HEAD
|_http-title: Apache2 Debian Default Page: It works
|_http-server-header: Apache/2.4.43 (Ubuntu)
```

An encoding detector suggested several possibilities. Its ranking alone could not confirm which interpretation matched the room.

### Additional scan output

```text
| http-robots.txt: 1 disallowed entry
```

### robots.txt on port 65524

```text
└─$ curl http://10.48.154.153:65524/robots.txt
User-Agent:*
Disallow:/
Robots Not Allowed
User-Agent:[value redacted]
Allow:/
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 80/tcp | http | nginx 1.16.1 |
| 6498/tcp | ssh | OpenSSH 7.6p1 |
| 65524/tcp | http | Apache httpd 2.4.43 |

### Web directory permissions · terminal excerpt

```text
boring@kral4-PC:/var/www$ ls -la
total 16
drwxr-xr-x  3 root   root   4096 Jun 15  2020 .
drwxr-xr-x 14 root   root   4096 Jun 13  2020 ..
drwxr-xr-x  4 root   root   4096 Jun 15  2020 html
```

The html directory belonged to root. The separate owner and group columns helped me distinguish ownership from the permissions shown on the left.

## Vulnerability Identification
{: #section-6}

The scan located HTTP on ports 80 and 65524 and SSH on 6498. Checking each application separately mattered because the two HTTP responses advertised different method sets. The source screenshot shows several possible encodings for a short input; that ranking was a lead, not a verified decoding. The later transcript moves to scheduled jobs and references user and root objectives.

### User file

```text
boring@kral4-PC:~$ cat user.txt
User Flag But It Seems Wrong Like It`s Rotated Or Something
[FLAG REDACTED]
```

### Directory listings

```text
# ls
html

# ls -la
total 40
drwx------  5 root root 4096 Jun 15  2020 .
drwxr-xr-x 23 root root 4096 Jun 15  2020 ..
-rw-------  1 root root  883 Jun 15  2020 .bash_history
-rw-r--r--  1 root root 3136 Jun 15  2020 .bashrc
drwx------  2 root root 4096 Jun 13  2020 .cache
drwx------  3 root root 4096 Jun 13  2020 .gnupg
drwxr-xr-x  3 root root 4096 Jun 13  2020 .local
-rw-r--r--  1 root root  148 Aug 17  2015 .profile
-rw-r--r--  1 root root   39 Jun 15  2020 .root.txt
-rw-r--r--  1 root root   66 Jun 14  2020 .selected_editor
# cat .root.txt
[FLAG REDACTED]
```

### How I read the cipher results

The dCode Cipher Identifier warned that the sample was short and that few results were significant. Base62 Encoding, Periodic Table Cipher and Base64 Coding appeared among its suggestions. With that warning, I couldn’t use the first suggestion as proof of the encoding.

## Flag Summary
{: #section-11}

The transcript contains flag values. I have redacted them and left their individual stage assignments unverified.

## Vulnerability Remediation
{: #section-12}

Restrict job permissions, review parent directory ownership and monitor changes to scheduling configuration.

## Key Takeaways
{: #section-14}

Keep each web response with its port and verify interpretations against independent evidence.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
