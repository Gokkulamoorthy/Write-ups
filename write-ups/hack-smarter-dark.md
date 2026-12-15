---
layout: "room"
title: "Dark"
platform: "Hack Smarter"
topic: "WordPress and host security"
summary: "WordPress offered an update. The notice identified the available version, while terminal output established the final root identity."
permalink: "/rooms/hack-smarter-dark.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | Hack Smarter |
| Room | Dark |
| Category | WordPress and host security |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review the CMS, installed components and host execution boundaries.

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
└─$ rustscan -a 10.0.25.117 -- -A
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.9p1 Ubuntu 3ubuntu0.15 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.52 ((Ubuntu))
|_http-server-header: Apache/2.4.52 (Ubuntu)
| http-methods:
|_  Supported Methods: GET HEAD POST OPTIONS
|_http-title: Dark &#8211; Just another WordPress site
```

The update prompt could easily be mistaken for the installed version. I treated it only as evidence that an update was available.

### Additional scan output

```text
|_http-generator: WordPress 6.0
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.9p1 |
| 80/tcp | http | Apache httpd 2.4.52 |

### WordPress update notice
{: #room-evidence}

![WordPress dashboard showing the update notice and plugin installation status](../assets/evidence/hack-smarter-dark-dashboard.webp)

## Vulnerability Identification
{: #section-6}

The web investigation identified WordPress. A dashboard screenshot shows an update notice, which establishes that an update was offered but does not establish the installed version. The scan and advisory list therefore need to be read separately from the host transcript, where UID 0 provides direct evidence of root access. The notes reference user and root objectives.

### Web directory

```text
www-data@dark:/var/www$ ls
ls
[host directory omitted]
html
user.txt
www-data@dark:/var/www$ cat user.txt
cat user.txt
[FLAG REDACTED]
```

### Shell startup messages

```text
bash: cannot set terminal process group (847): Inappropriate ioctl for device
bash: no job control in this shell
```

### Service identity · terminal excerpt

```text
www-data@dark:/tmp$ id
uid=33(www-data) gid=33(www-data) groups=33(www-data),121(docker)
```

I checked the numeric user and the supplementary groups separately. The process ran as www-data and also belonged to the docker group. The later root prompt belongs to a different session.

### Session identity

```text
# id
id
uid=0(root) gid=0(root) groups=0(root),1(daemon),2(bin),3(sys),4(adm),6(disk),10(uucp),11,20(dialout),26(tape),27(sudo)
```

### Final identity recorded in the lab

```text
root@e794230ca463:/# id
uid=0(root) gid=0(root) groups=0(root)
```

### File reads · values withheld

```text
cat /root/root.txt
[FLAG REDACTED]
```

### What each screenshot established

The advisory explained why its author delayed publishing a proof of concept. The browser then showed a WordPress session cookie. In the dashboard, the installer displayed the following sequence.

```text
Unpacking the package…
Installing the plugin…
Plugin installed successfully.
```

That confirmed installation. The later container warning concerned Docker group permissions, and the terminal identity output records the privilege level reached.

## Flag Summary
{: #section-11}

The transcript records UID 0 and references user and root objectives. Any flag values are omitted.

## Vulnerability Remediation
{: #section-12}

Update WordPress and extensions, remove unused plugins, and review upload and scheduled-task permissions.

## Key Takeaways
{: #section-14}

Record the running build independently and restrict who can install plugins.

## References
{: #section-15}

Source: Hack Smarter room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
