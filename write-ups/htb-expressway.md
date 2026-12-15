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
Starting Nmap 7.94SVN ( https://nmap.org ) at 2025-10-06 18:54 IST
Stats: 0:03:50 elapsed; 0 hosts completed (1 up), 1 undergoing UDP Scan
UDP Scan Timing: About 22.02% done; ETC: 19:11 (0:13:31 remaining)
Stats: 0:10:00 elapsed; 0 hosts completed (1 up), 1 undergoing UDP Scan
UDP Scan Timing: About 54.51% done; ETC: 19:12 (0:08:20 remaining)
Stats: 0:14:36 elapsed; 0 hosts completed (1 up), 1 undergoing UDP Scan
UDP Scan Timing: About 79.06% done; ETC: 19:12 (0:03:52 remaining)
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

![UDP results distinguish open port 500 from open or filtered ports 68, 69 and 4500](../assets/evidence/htb-expressway-udp.webp)
{: #room-evidence}

**Reading the result**

Only port 500 returned a definite open result. I kept the other three UDP entries marked open|filtered because the scan could not distinguish those states.

### TCP scan output

```text
Starting Nmap 7.94SVN ( https://nmap.org ) at 2025-10-06 21:29 IST
Nmap scan report for 10.10.11.87
Host is up (0.34s latency).
Not shown: 999 closed tcp ports (reset)
PORT   STATE SERVICE
22/tcp open  ssh

Nmap done: 1 IP address (1 host up) scanned in 22.54 seconds
```

![Expressway TCP scan showing SSH on port 22](../assets/evidence/htb-expressway-16.webp)

## Enumeration
{: #section-5}

The TCP screenshot records SSH on port 22. The UDP scan adds ISAKMP on port 500.

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

I connected through SSH. My notes record sudo version `1.9.17` and identify CVE-2025-32463 for review.

The notes identify CVE-2025-32463 in sudo. Local privilege impact depends on the installed build and vendor patch status.

### From the login banner to the root session

The SSH banner identified Debian and the kernel build. The first directory listing put the user flag in the login session. In the later screenshot I checked the numeric identity before reading the root file.

```text
ike@expressway:~$ ls
linpeas.sh  privesc.sh  user.txt
ike@expressway:~$ cat user.txt
[FLAG REDACTED]
```

```text
root@expressway:/# id
uid=0(root) gid=0(root) groups=0(root),13(proxy),1001(ike)
root@expressway:/# cd root/
root@expressway:/root# ls
root.txt
root@expressway:/root# cat root.txt
[FLAG REDACTED]
```

## Flag Summary
{: #section-11}

The screenshots show values returned for both `user.txt` and `root.txt`. Both values are redacted. The screenshots do not show submission results.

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
