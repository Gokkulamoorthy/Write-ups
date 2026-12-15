---
layout: "room"
title: "Recruit"
platform: "TryHackMe"
topic: "Web and SSH exposure"
summary: "The candidate dashboard showed approval controls alongside an administrator objective. The screenshot confirms how far the application session reached."
permalink: "/rooms/tryhackme-recruit.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Recruit |
| Category | Web and SSH exposure |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Distinguish the public application surface from remote administration.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

<a id="room-evidence"></a>
<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
┌──(darkman㉿Man)-[~/CTF/Rooms]
└─$ rustscan -a 10.49.144.73 -- -A
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.7 (Ubuntu Linux; protocol 2.0)
53/tcp open  domain  syn-ack ttl 62 ISC BIND 9.16.1 (Ubuntu Linux)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.41 ((Ubuntu))
| http-methods:
|_  Supported Methods: GET HEAD POST OPTIONS
|_http-title: Recruit
|_http-server-header: Apache/2.4.41 (Ubuntu)
```

The candidate list shows that records were visible. The approval buttons indicate a possible write action, while the screenshot only records the view.

### Additional scan output

```text
Host is up, received echo-reply ttl 62 (0.029s latency).
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
Nmap done: 1 IP address (1 host up) scanned in 23.13 seconds
```

### Scan diagnostics

```text
Warning: OSScan results may be unreliable because we could not find at least 1 open and 1 closed port
Device type: general purpose|phone
Network Distance: 3 hops
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
```

### DNS response and operating system estimates

```text
| dns-nsid:
|_  bind.version: 9.16.1-Ubuntu
Running (JUST GUESSING): Linux 4.X|5.X|2.6.X|3.X (96%), Google Android 10.X|11.X|12.X (93%)
OS CPE: cpe:/o:linux:linux_kernel:4 cpe:/o:linux:linux_kernel:5 cpe:/o:google:android:10 cpe:/o:google:android:11 cpe:/o:google:android:12 cpe:/o:linux:linux_kernel:5.4 cpe:/o:linux:linux_kernel:2.6.32 cpe:/o:linux:linux_kernel:3
OS fingerprint not ideal because: Missing a closed TCP port so results incomplete
Uptime guess: 5.983 days (since Fri Jun 12 22:11:30 2026)
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 53/tcp | domain | ISC BIND 9.16.1 |
| 80/tcp | http | Apache httpd 2.4.41 |

### Session cookie · terminal excerpt

```text
| http-cookie-flags:
|   /:
|     PHPSESSID:
|_      httponly flag not set
```

The response lacked HttpOnly on PHPSESSID. I treated cookie protection and the dashboard’s approval permissions as separate findings.

## Vulnerability Identification
{: #section-6}

The administrator view showed candidate records and approval controls. I could verify that the session could read the list. The screenshot does not demonstrate that changing an application succeeded.

### Candidate Applications · dashboard transcript

| ID | Name | Position | Status |
| --- | --- | --- | --- |
| 1 | Alice Johnson | Frontend Developer | Approved |
| 2 | Bob Smith | Backend Developer | Under Review |
| 3 | Charlie Brown | Security Analyst | Rejected |
| 4 | Diana Prince | HR Executive | Selected |

The dashboard also displayed a candidate search field and an Access API control. The flag above the table is withheld.

### Comparing the candidate results

The first four candidates stayed in the same order across the search screenshots. A fifth row changed between responses. It showed a database name, then table names, column names and finally account data. That last result established a confidentiality issue. The administrator dashboard separately showed Approve and Reject controls.

## Flag Summary
{: #section-11}

The Candidate Applications screenshot shows the administrator flag. Its value is redacted.

## Vulnerability Remediation
{: #section-12}

Review application route authorization and limit SSH network reachability.

## Key Takeaways
{: #section-14}

Check read and update permissions independently for each candidate record.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
