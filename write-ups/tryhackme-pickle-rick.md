---
layout: "room"
title: "Pickle Rick"
platform: "TryHackMe"
topic: "Web application and sudo"
summary: "The portal exposed a command panel. The permissions of its service account determined how far that access could reach."
permalink: "/rooms/tryhackme-pickle-rick.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Pickle Rick |
| Category | Web application and sudo |
| Target | Authorized lab environment |

![Pickle Rick room artwork](../assets/evidence/tryhackme-pickle-rick-5.webp)

## Objective
{: #section-2}

Assess web exposure and local administrative permissions.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **nmap** — Identify services and versions
- **gobuster** — Review web directory discovery

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · output excerpt**

```text
PORT   STATE SERVICE REASON  VERSION
22/tcp open  ssh     syn-ack OpenSSH 8.2p1 Ubuntu 4ubuntu0.11 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack Apache httpd 2.4.41 ((Ubuntu))
| http-methods:
|_  Supported Methods: GET POST OPTIONS HEAD
|_http-server-header: Apache/2.4.41 (Ubuntu)
|_http-title: Rick is sup4r cool
```

The portal and the underlying operating system had different permission checks. The account’s administrative rights were a separate finding.

### Additional scan output

```text
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
```

**Reading the result**

The title tied the port 80 response to the room portal. The supported methods describe HTTP requests, while the command panel appears in the application itself.

## Enumeration
{: #section-5}

While analyzing, I found the 1st flag

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 80/tcp | http | Apache httpd 2.4.41 |

### Room banner
{: #room-evidence}

![Pickle Rick room banner](../assets/evidence/tryhackme-pickle-rick-46.webp)

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The notes treat sudo review as a separate local stage. The web finding and the administrative delegation must both be considered when assessing the impact.

The notes cover HTTP, SSH and sudo. Web service accounts should have tightly constrained administrative rights.

### Ingredient files

```text
www-data@ip-10-49-181-147:/var/www/html$ cat Sup3rS3cretPickl3Ingred.txt
[ANSWER REDACTED]

www-data@ip-10-49-181-147:/home/rick$ cat "second ingredients"
[ANSWER REDACTED]
```

### From the reminder to the portal

The page source contained a reminder comment about the account. The next screenshot showed the Rick Portal with a Commands tab, an input field and an Execute button. I treated that screen as evidence of access to the panel. The two flag results came from the room notes.

## Flag Summary
{: #section-11}

I found the first and second flags. Both values are redacted.

## Vulnerability Remediation
{: #section-12}

Review web authorization and remove broad sudo permissions from service accounts.

## Key Takeaways
{: #section-14}

Limit the service account even when a portal already requires authentication.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
