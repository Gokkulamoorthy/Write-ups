---
layout: "room"
title: "Lo-Fi"
platform: "TryHackMe"
topic: "Local file inclusion"
summary: "The music site returned files beyond its intended song pages. The failed filename guesses helped explain what the application was actually reading."
permalink: "/rooms/tryhackme-lo-fi.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Lo-Fi |
| Category | Local file inclusion |
| Target | Authorized lab environment |

![Lo-Fi headphones artwork](../assets/evidence/tryhackme-lo-fi-7.webp)

## Objective
{: #section-2}

Review how the web application handles requests for files.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

The original notes use a typographic dash. This block preserves that transcription.

**Service scan · command and selected output**

```text
rustscan -a <IP> — -A
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.4 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 61 Apache httpd 2.2.22 ((Ubuntu))
| http-methods:
|_  Supported Methods: GET POST OPTIONS
|_http-title: Lo-Fi Music
|_http-server-header: Apache/2.2.22 (Ubuntu)
```

My first guesses about the objective filename failed. The application’s response differentiated a missing file from a successful read.

**Reading the result**

The title identified the music application. The server header identified Apache. Neither field described which files the application would return.

## Enumeration
{: #section-5}

While enumerating the web application hosted on port 80, I clicked through the various site functions and identified a parameter that appeared vulnerable to Local File Inclusion (LFI).

To find the flag, I initially attempted to read standard flag file locations (like user.txt), but the server responded with "file does not exist."

After testing a few variations, I simply requested the file named flag.txt, which successfully returned the final challenge flag.

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 80/tcp | http | Apache httpd 2.2.22 |

### Music application
{: #room-evidence}

![Lo-Fi music application landing page](../assets/evidence/tryhackme-lo-fi-49.webp)

### File request · screenshot transcript

```text
Sorry, [path omitted]/user.txt does not exist.
```

The music page stayed visible and displayed the error below the heading “Cool beats to listen to”. This request returned no file contents.

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The notes describe local file inclusion. The finding concerns which files the application can read on behalf of an unauthenticated client.

Local file inclusion indicates that a request can reach files outside the intended application resource set.

### Three responses from the music page

Across all three screenshots the heading stayed the same, “Cool beats to listen to”. The content below it changed. First I saw system account records. A second request returned the missing-file error above. The last screenshot showed a single flag value. The unchanged search box and discography helped me distinguish the application layout from the file contents.

## Flag Summary
{: #section-11}

The room notes report a successful read of the flag file. The value is redacted.

## Vulnerability Remediation
{: #section-12}

Map input to fixed resource identifiers and limit filesystem permissions of the web service.

## Key Takeaways
{: #section-14}

Map a short list of track identifiers to approved files and keep application data outside that set.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
