---
layout: "room"
title: "Wonderland"
platform: "TryHackMe"
topic: "Linux privilege boundaries"
summary: "The web trail led into a Linux permissions problem. The transcript records a change of identity before the final root check."
permalink: "/rooms/tryhackme-wonderland.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Wonderland |
| Category | Linux privilege boundaries |
| Target | Authorized lab environment |

![Wonderland room artwork](../assets/evidence/tryhackme-wonderland-9.webp)
{: #room-evidence}

## Objective
{: #section-2}

Review local execution under different user privileges.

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
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 7.6p1 Ubuntu 4ubuntu0.3 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Golang net/http server (Go-IPFS json-rpc or InfluxDB API)
|_http-title: Follow the white rabbit.
| http-methods:
|_  Supported Methods: GET HEAD POST OPTIONS
```

Several local accounts appeared during the session. I used the identity output to distinguish what each account could actually do.

## Enumeration
{: #section-5}

```text
rabbit@wonderland:/home/rabbit$ ./teaParty
Welcome to the tea party!
The Mad Hatter will be here soon.
Probably by Tue, 21 Apr 2026 16:09:46 +0000
Ask very nicely, and I will give you some tea while you wait for him
yes
Segmentation fault (core dumped)

rabbit@wonderland:/home/rabbit$ strings teaParty

Command 'strings' not found, but can be installed with:

apt install binutils
```

The program crashed after I entered `yes`. My next command failed for a separate reason. The machine didn’t have `strings` installed.

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 7.6p1 |
| 80/tcp | http | Version not shown |

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The local findings involve elevated execution and trust in program dependencies. Review each privilege boundary independently.

The notes cover sudo, SUID and Python. Privileged execution can inherit untrusted paths or dependencies.

### Home directory permissions · terminal excerpt

```text
rabbit@wonderland:/home/rabbit$ ls -la
total 40
drwxr-x--- 2 rabbit rabbit  4096 May 25  2020 .
drwxr-xr-x 6 root   root    4096 May 25  2020 ..
lrwxrwxrwx 1 root   root       9 May 25  2020 .bash_history -> /dev/null
-rw-r--r-- 1 rabbit rabbit   220 May 25  2020 .bash_logout
-rw-r--r-- 1 rabbit rabbit  3771 May 25  2020 .bashrc
-rw-r--r-- 1 rabbit rabbit   807 May 25  2020 .profile
```

The dot entry represents the current directory. Its owner had full access, its group could read and traverse it, and other users had no permissions.

### Final identity recorded in the lab

```text
# id
uid=0(root) gid=1003(hatter) groups=1003(hatter)
```

### Login banner

```text
alice@wonderland.thm's password: PASSWORD
Welcome to Ubuntu 18.04.4 LTS (GNU/Linux 4.15.0-101-generic x86_64)

 * Documentation:  https://help.ubuntu.com
 * Management:     https://landscape.canonical.com
 * Support:        https://ubuntu.com/advantage
```

### File type

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/wonderland]
└─$ file teaParty
teaParty: ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, for GNU/Linux 3.2.0, BuildID[sha1]=75a832557e341d3f65157c22fafd6d6ed7413474, not stripped
```

### Local files

```text
alice@wonderland:/$ cat /root/user.txt
[FLAG REDACTED]

hatter@wonderland:/home/hatter$ cat password.txt
PASSWORD

# cd ..
# ls
alice  hatter  rabbit  tryhackme
# cd alice
# ls
random.py  root.txt  walrus_and_the_carpenter.py
# cat root.txt
[FLAG REDACTED]
```

## Flag Summary
{: #section-11}

Got the user.txt flag in the root directory.

The transcript records UID 0 and a flag-format match. The value is redacted.

## Vulnerability Remediation
{: #section-12}

Review sudo and SUID inventory and ensure elevated programs load trusted dependencies from protected directories.

## Key Takeaways
{: #section-14}

A privileged program depends on every module and executable it loads.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
