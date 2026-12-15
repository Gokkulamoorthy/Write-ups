---
layout: "room"
title: "Touch"
platform: "HTB"
topic: "Web application"
summary: "The DeviceHub status page showed a firmware version, while the Windows permission listing exposed a separate issue with who could modify files."
permalink: "/rooms/htb-touch.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | HTB |
| Room | Touch |
| Category | Web application |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review how the web service exposes application functionality.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports
- **ffuf** — Review web discovery results

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
┌──(darkman㉿Man)-[~]
└─$ rustscan -a 10.129.3.207 -- -A
PORT     STATE SERVICE       REASON          VERSION
135/tcp  open  msrpc         syn-ack ttl 127 Microsoft Windows RPC
3389/tcp open  ms-wbt-server syn-ack ttl 127 Microsoft Terminal Service
5985/tcp open  http          syn-ack ttl 127 Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
|_http-server-header: Microsoft-HTTPAPI/2.0
|_http-title: Not Found
8443/tcp open  http          syn-ack ttl 127 Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
| http-methods:
|_  Supported Methods: GET HEAD POST OPTIONS
|_http-server-header: Microsoft-HTTPAPI/2.0
```

The dashboard described device health. I needed the Windows access-control listing to understand the permissions on the plugin directory.

### Additional scan output

```text
| http-title: Nexion DeviceHub - Login
```

### XML parser response

```text
|_http-trane-info: Problem with XML parsing of /evox/about
|_http-favicon: Unknown favicon MD5: 3ED9B25E54B8EC721B21AD7D869875D0
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 135/tcp | msrpc | Version not shown |
| 3389/tcp | ms-wbt-server | Version not shown |
| 5985/tcp | http | Microsoft HTTPAPI httpd 2.0 |
| 8443/tcp | http | Microsoft HTTPAPI httpd 2.0 |

- RPC was reachable. The scan output alone does not establish interface permissions.

### Device status
{: #room-evidence}

![Touch device status response showing its firmware and online state](../assets/evidence/htb-touch-24.webp)

![Touch dashboard showing online devices](../assets/evidence/htb-touch-25.webp)

### Kiosk and scanner errors

![Touch self-check-in kiosk screen](../assets/evidence/htb-touch-26.webp)

![Touch dashboard showing an offline scanner and printer](../assets/evidence/htb-touch-27.webp)

![Touch kiosk scanner error](../assets/evidence/htb-touch-28.webp)

### HTTP response · terminal excerpt

```text
|_http-cors: GET POST PUT OPTIONS
```

The CORS response listed PUT alongside GET, POST and OPTIONS. An advertised method cannot tell me which actions an authenticated user may perform.

## Vulnerability Identification
{: #section-6}

The service scan showed two HTTP endpoints alongside Windows management services. The device-status response identified the firmware and online state, and the dashboard screenshots recorded both online and offline devices. Those observations explain what the kiosk exposed. The Windows permissions output separately documents which accounts could modify application files. Treat these as distinct findings on the same host.

### Assessment and directory permissions

![HTB Airways folder showing the database configuration, sync script and date refresh files](../assets/evidence/htb-touch-33.webp)

![Touch assessment summary showing configuration and hardening findings](../assets/evidence/htb-touch-32.webp)

![Touch Windows directory permissions output](../assets/evidence/htb-touch-38.webp)

![Windows access list showing Modify permission for Authenticated Users on the plugin directory](../assets/evidence/htb-touch-permissions.webp)

### File reads · values withheld

```text
C:\Users\Administrator\Desktop>type root.txt
type root.txt
[FLAG REDACTED]
```

## Flag Summary
{: #section-11}

The terminal returned a value for root.txt. The screenshot and transcript do not establish submission status.

## Vulnerability Remediation
{: #section-12}

Review HTTP routes and access controls. Confirm that sensitive functions require the intended privileges.

## Key Takeaways
{: #section-14}

Read the rights assigned to each group. Modify permission includes changes to files as well as reading them.

## References
{: #section-15}

Source: HTB room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
