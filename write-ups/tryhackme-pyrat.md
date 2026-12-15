---
layout: "room"
title: "Pyrat"
platform: "TryHackMe"
topic: "Python service and access controls"
summary: "The scanner suggested HTTP on port 8000. A Python error in response to GET gave me a better clue about what was listening."
permalink: "/rooms/tryhackme-pyrat.html"
featured: 2
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Pyrat |
| Category | Python service and access controls |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review the behavior and permissions of the exposed service.

## Tools Used
{: #section-3}

Netcat (`nc`) was used for the recorded TCP connection. The scan output was preserved without its command line.

<a id="room-evidence"></a>
<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

### Service scan result
The export starts at the output header. The scanner invocation and its options were not recorded.
```text
PORT     STATE SERVICE  REASON         VERSION
22/tcp   open  ssh      syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.13 (Ubuntu Linux; protocol 2.0)
8000/tcp open  http-alt syn-ack ttl 62 SimpleHTTP/0.6 Python/3.11.2
|_http-open-proxy: Proxy might be redirecting requests
|_http-server-header: SimpleHTTP/0.6 Python/3.11.2
| http-methods:
|_  Supported Methods: GET HEAD POST OPTIONS
```

### TCP connection and result

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/Pyrat]
└─$ nc 10.145.167.5 8000 -v
pyrat.thm [10.145.167.5] 8000 (?) open
print(pwd)
name 'pwd' is not defined
print(os.listdir('/'))
['lib', 'boot', 'sbin', 'var', 'lib32', 'media', 'libx32', 'proc', 'etc', 'lost+found', 'opt', 'tmp', 'sys', 'srv', 'home', 'run', 'mnt', 'root', 'dev', 'swap.img', 'usr', 'bin', 'lib64']
```
This confirmed that the client could open a TCP connection. The scan also recorded the response `name 'GET' is not defined` to an HTTP probe. That response was the reason to investigate the application behind the port label.

### Additional scan output

```text
|_http-favicon: Unknown favicon MD5: FBD3DB4BEF1D598ED90E26610F23A63F
|_http-title: Site doesn't have a title (text/html; charset=utf-8).
| fingerprint-strings:
|   DNSStatusRequestTCP, DNSVersionBindReqTCP, JavaRMI, LANDesk-RC, NotesRPC, Socks4, X11Probe, afp, giop:
|     source code string cannot contain null bytes
|   FourOhFourRequest, LPDString, SIPOptions:
|     invalid syntax (<string>, line 1)
|   GetRequest:
|     name 'GET' is not defined
|   HTTPOptions, RTSPRequest:
|     name 'OPTIONS' is not defined
|   Help:
|_    name 'HELP' is not defined
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 8000/tcp | http-alt | SimpleHTTP/0.6 Python/3.11.2 |

- The scan identified a possible alternate HTTP endpoint.

### Application responses · terminal excerpt

```text
| fingerprint-strings:
|   DNSStatusRequestTCP, DNSVersionBindReqTCP, JavaRMI, LANDesk-RC, NotesRPC, Socks4, X11Probe, afp, giop:
|     source code string cannot contain null bytes
|   FourOhFourRequest, LPDString, SIPOptions:
|     invalid syntax (<string>, line 1)
|   GetRequest:
|     name 'GET' is not defined
|   HTTPOptions, RTSPRequest:
|     name 'OPTIONS' is not defined
|   Help:
|_    name 'HELP' is not defined
```

The service treated GET, OPTIONS and HELP as undefined names. That repeated pattern explained why the HTTP label was a poor description of the session.

## Vulnerability Identification
{: #section-6}

### Assessment and reasoning

The service's authentication and authorization decisions matter independently of which protocol the scanner guessed.

The notes discuss a Python service. Its security depends on authenticating operations and constraining what the service identity can access.

## Exploitation / Initial Access
{: #section-7}

The later transcript shows an interactive session under the web service account. The public record retains the resulting identity and permission evidence.

## Post-Exploitation
{: #section-8}

### Recorded session output
```text
bash: /root/.bashrc: Permission denied
www-data@ip-10-145-167-5:~$
```
The prompt identifies the session as `www-data`. The shell reported a permission error when reading the root account’s startup file.

## Privilege Escalation
{: #section-9}

The supplied transcript ends at the `www-data` prompt. It contains no subsequent identity check showing elevated privileges.

## Flag Summary
{: #section-11}

The published evidence does not confirm a flag result.

## Vulnerability Remediation
{: #section-12}

Isolate the process and review access checks and logging for privileged operations.

## Challenges and Troubleshooting
{: #section-13}

The initial TCP connection succeeded. The later permission error came from a session running as www-data, which explains why the root startup file was inaccessible.

## Key Takeaways
{: #section-14}

Service labels are guesses. Compare them with application responses and the identity actually recorded.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
