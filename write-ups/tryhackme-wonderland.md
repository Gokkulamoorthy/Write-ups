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

**Recorded command**

```text
rustscan -a <IP> — -A
```

The original notes use a typographic dash. This block preserves that transcription.

**Selected scan output**

```text
PORT   STATE SERVICE REASON         VERSION
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 7.6p1 Ubuntu 4ubuntu0.3 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Golang net/http server (Go-IPFS json-rpc or InfluxDB API)
|_http-title: Follow the white rabbit.
|_  Supported Methods: GET HEAD POST OPTIONS
```

Several local accounts appeared during the session. I used the identity output to distinguish what each account could actually do.

## Enumeration
{: #section-5}

I attempted to analyze the binary with strings, but the tool was not installed on the target.

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 7.6p1 |
| 80/tcp | http | Version not shown |

### Room images
{: #room-evidence}

![Wonderland room artwork](../assets/evidence/tryhackme-wonderland-9.webp)

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The local findings involve elevated execution and trust in program dependencies. Review each privilege boundary independently.

The notes cover sudo, SUID and Python. Privileged execution can inherit untrusted paths or dependencies.

### Final identity recorded in the lab

```text
uid=0(root)
```

## Flag Summary
{: #section-11}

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
