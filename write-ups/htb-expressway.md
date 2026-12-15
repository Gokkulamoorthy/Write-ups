---
layout: "room"
title: "Expressway"
platform: "HTB"
topic: "Linux privilege management"
summary: "The TCP scan showed SSH. The UDP results added an IPsec service on port 500 and changed the picture of the host."
permalink: "/rooms/htb-expressway.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | HTB |
| Room | Expressway |
| Category | Linux privilege management |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Assess exposed services and local privilege boundaries.

## Tools Used
{: #section-3}

Nmap recorded the TCP and UDP results. The room notes also identify ike-scan.

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
nmap -sU 10.10.11.87
Nmap scan report for 10.10.11.87
Host is up (0.59s latency).
Not shown: 996 closed udp ports (port-unreach)
PORT     STATE         SERVICE
68/udp   open|filtered dhcpc
69/udp   open|filtered tftp
500/udp  open          isakmp
4500/udp open|filtered nat-t-ike

Nmap done: 1 IP address (1 host up) scanned in 1148.04 seconds
```

The UDP screenshot distinguishes open from open-or-filtered. Only port 500 has an unambiguous open result among the listed UDP ports.

**Reading the result**

Only port 500 returned a definite open result. I kept the other three UDP entries marked open|filtered because the scan could not distinguish those states.

## Enumeration
{: #section-5}

The TCP screenshot records SSH on port 22. The UDP scan adds ISAKMP on port 500.

### Room images
{: #room-evidence}

![UDP results distinguish open port 500 from open or filtered ports 68, 69 and 4500](../assets/evidence/htb-expressway-udp.webp)

![Expressway TCP scan showing SSH on port 22](../assets/evidence/htb-expressway-16.webp)

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

CVE-2025-32463 is the issue named in the notes. Review the installed sudo build and the root-level trust boundary.

The notes identify CVE-2025-32463 in sudo. Local privilege impact depends on the installed build and vendor patch status.

## Flag Summary
{: #section-11}

The source extract identifies the local privilege finding. It does not independently confirm a flag outcome.

## Vulnerability Remediation
{: #section-12}

Update sudo using vendor packages and verify the installed build and sudo policy.

## Key Takeaways
{: #section-14}

Record protocol and state together. A tentative UDP response carries less weight than a confirmed open service.

## References
{: #section-15}

Source: HTB room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
