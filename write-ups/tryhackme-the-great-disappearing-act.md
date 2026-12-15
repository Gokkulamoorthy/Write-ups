---
layout: "room"
title: "The Great Disappearing Act"
platform: "TryHackMe"
topic: "Linux application and host controls"
summary: "Several ports returned the HopSec Asylum console title. Their HTTP responses differed even when the titles matched."
permalink: "/rooms/tryhackme-the-great-disappearing-act.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | The Great Disappearing Act |
| Category | Linux application and host controls |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review the relationship between the exposed application and host privileges.

## Tools Used
{: #section-3}

The export includes service results without a scanner invocation.

<a id="room-evidence"></a>
<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · output excerpt**

```text
PORT      STATE SERVICE         REASON         VERSION
22/tcp    open  ssh             syn-ack ttl 62 OpenSSH 9.6p1 Ubuntu 3ubuntu13.14 (Ubuntu Linux; protocol 2.0)
80/tcp    open  http            syn-ack ttl 62 nginx 1.24.0 (Ubuntu)
| http-methods:
|_  Supported Methods: GET HEAD
|_http-server-header: nginx/1.24.0 (Ubuntu)
|_http-title: HopSec Asylum - Security Console
8000/tcp  open  http-alt        syn-ack ttl 61
| http-methods:
|_  Supported Methods: GET HEAD OPTIONS
8080/tcp  open  http            syn-ack ttl 62 SimpleHTTPServer 0.6 (Python 3.12.3)
| http-methods:
|_  Supported Methods: GET HEAD
|_http-server-header: SimpleHTTP/0.6 Python/3.12.3
|_http-title: HopSec Asylum - Security Console
9001/tcp  open  tor-orport?     syn-ack ttl 62
13400/tcp open  hadoop-datanode syn-ack ttl 62 Apache Hadoop 1.24.0 (Ubuntu)
| http-methods:
|_  Supported Methods: GET HEAD
|_http-title: HopSec Asylum \xE2\x80\x93 Facility Video Portal
13401/tcp open  http            syn-ack ttl 62 Werkzeug httpd 3.1.3 (Python 3.12.3)
|_http-server-header: Werkzeug/3.1.3 Python/3.12.3
|_http-title: 404 Not Found
13402/tcp open  http            syn-ack ttl 62 nginx 1.24.0 (Ubuntu)
| http-methods:
|_  Supported Methods: GET HEAD
|_http-title: Welcome to nginx!
|_http-server-header: nginx/1.24.0 (Ubuntu)
|_http-cors: HEAD GET OPTIONS
13403/tcp open  unknown         syn-ack ttl 62
| fingerprint-strings:
|   DNSStatusRequestTCP, DNSVersionBindReqTCP, Help, Kerberos, LANDesk-RC, LDAPBindReq, LDAPSearchReq, LPDString, NCP, RPCCheck, SIPOptions, SMBProgNeg, SSLSessionReq, TLSSessionReq, TerminalServer, TerminalServerCookie, X11Probe:
|     HTTP/1.1 400 Bad Request
|     Connection: close
|   FourOhFourRequest:
|     HTTP/1.1 404 Not Found
|     Date: Sat, 18 Apr 2026 12:14:30 GMT
|     Connection: close
|   GetRequest:
|     HTTP/1.1 404 Not Found
|     Date: Sat, 18 Apr 2026 12:14:23 GMT
|     Connection: close
|   HTTPOptions, RTSPRequest:
|     HTTP/1.1 404 Not Found
|     Date: Sat, 18 Apr 2026 12:14:25 GMT
|_    Connection: close
13404/tcp open  unknown         syn-ack ttl 62
```

Matching page titles made the endpoints look interchangeable. I kept the per-port responses together to preserve the differences.

### Additional scan output

```text
| http-title: Fakebook - Sign In
```

### HTTP response headers for a missing page

```text
|   FourOhFourRequest:
|     HTTP/1.0 404 Not Found
|     Content-Type: text/html
|     X-Frame-Options: DENY
|     Content-Length: 179
|     Vary: Accept-Language
|     Content-Language: en
|     X-Content-Type-Options: nosniff
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 9.6p1 |
| 80/tcp | http | nginx 1.24.0 |
| 8000/tcp | http-alt | Version not shown |
| 8080/tcp | http | SimpleHTTPServer 0.6 |
| 9001/tcp | tor-orport? | Version not shown |
| 13400/tcp | hadoop-datanode | Version not shown |
| 13401/tcp | http | Version not shown |
| 13402/tcp | http | nginx 1.24.0 |
| 13403/tcp | unknown | Version not shown |
| 13404/tcp | unknown | Version not shown |

- The scan identified a possible alternate HTTP endpoint.

### Redirect response · terminal excerpt

```text
|     HTTP/1.0 302 Found
|     Content-Type: text/html; charset=utf-8
|     Location: /posts/
|     X-Frame-Options: DENY
|     Content-Length: 0
```

The relative redirect preserved the current host and port. I kept the port alongside the page title so I could distinguish the responses from different listeners.

## Vulnerability Identification
{: #section-6}

The scan listed SSH and web services, including several high-numbered ports. Some labels were tentative. The HTTP method responses varied across endpoints, which makes a single host-wide description misleading. The later transcript turned to local execution and sudo. It supports a review of host permissions, while the flag outcome remains unconfirmed.

### Login banner

```text
mcskidy@10.144.138.31's password: PASSWORD
Welcome to Ubuntu 24.04.3 LTS (GNU/Linux 6.14.0-1014-aws x86_64)

 * Documentation:  https://help.ubuntu.com
 * Management:     https://landscape.canonical.com
 * Support:        https://ubuntu.com/pro
```

### README

```text
mcskidy@tbfc-web01:~$ cat README.txt
For all TBFC members,
Yesterday I spotted yet another Eggsploit on our servers.
Not sure what it means yet, but Wareville is in danger.
To be prepared, I'll write the security guide by tomorrow.
As a precaution, I'll also hide the guide from plain view.
~ McSkidy
```

## Flag Summary
{: #section-11}

No flag capture is confirmed in the published evidence.

## Vulnerability Remediation
{: #section-12}

Restrict administrative access and periodically audit the rights assigned to application identities.

## Key Takeaways
{: #section-14}

Tie observations to a specific endpoint before drawing conclusions about the whole host.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
