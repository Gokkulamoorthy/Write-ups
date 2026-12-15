---
layout: "room"
title: "Lookup"
platform: "TryHackMe"
topic: "Web and Linux services"
summary: "The HTTP response redirected to lookup.thm. That explained why the scan had no final page title."
permalink: "/rooms/tryhackme-lookup.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Lookup |
| Category | Web and Linux services |
| Target | Authorized lab environment |

![Lookup room artwork](../assets/evidence/tryhackme-lookup-1.webp)
{: #room-evidence}

## Objective
{: #section-2}

Map the HTTP and SSH services and assess trust boundaries.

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
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.9 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.41 ((Ubuntu))
| http-methods:
|  Supported Methods: GET HEAD POST OPTIONS
|_http-title: Did not follow redirect to http://lookup.thm
|_http-server-header: Apache/2.4.41 (Ubuntu)
```

The scanner stopped at the redirect. The destination hostname was the strongest application clue in this portion of the transcript.

### Additional scan output

```text
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
```

### Operating system and uptime estimates

```text
Running (JUST GUESSING): Linux 4.X|5.X|2.6.X (96%), Google Android 10.X|11.X|12.X (93%), Adtran embedded (92%)
OS CPE: cpe:/o:linux:linux_kernel:4 cpe:/o:linux:linux_kernel:5 cpe:/o:google:android:10 cpe:/o:google:android:11 cpe:/o:google:android:12 cpe:/h:adtran:424rg cpe:/o:linux:linux_kernel:5.4 cpe:/o:linux:linux_kernel:2.6.32
Uptime guess: 28.101 days (since Wed Mar 18 09:38:39 2026)
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 80/tcp | http | Apache httpd 2.4.41 |

### Fingerprint quality · terminal excerpt

```text
Warning: OSScan results may be unreliable because we could not find at least 1 open and 1 closed port
Device type: general purpose|phone|specialized
Network Distance: 3 hops
OS fingerprint not ideal because: Missing a closed TCP port so results incomplete
```

The scan lacked a closed port for comparison. I kept the operating system estimate separate from the HTTP redirect, which I could observe directly.

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

Web discovery narrows attention to pages and controls that can be assessed independently of SSH.

HTTP and SSH serve distinct application and administrative roles. A service listing alone cannot establish a vulnerability.

## Flag Summary
{: #section-11}

No flag capture is confirmed in the published evidence.

## Vulnerability Remediation
{: #section-12}

Review application access controls and restrict SSH to approved users and networks.

## Key Takeaways
{: #section-14}

Record the redirect destination and distinguish the response from the page a browser eventually displays.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
