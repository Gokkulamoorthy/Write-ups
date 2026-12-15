---
layout: "room"
title: "Cap"
platform: "HTB"
topic: "Network diagnostics"
summary: "The FTP exchange in Wireshark explains why a packet capture needs the same protection as the data it contains."
permalink: "/rooms/htb-cap.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | HTB |
| Room | Cap |
| Category | Network diagnostics |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review visibility of diagnostic data.

## Tools Used
{: #section-3}

Nmap recorded the service inventory. Wireshark displayed the FTP login exchange inside the diagnostic capture.

<a id="room-evidence"></a>
<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
nmap -Pn 10.10.10.245
Nmap scan report for 10.10.10.245
Host is up (0.27s latency).
Not shown: 997 closed tcp ports (reset)
PORT   STATE SERVICE
21/tcp open  ftp
22/tcp open  ssh
80/tcp open  http

Nmap done: 1 IP address (1 host up) scanned in 70.82 seconds
```

A list of packets can look harmless until the protocol fields reveal a login exchange. I treated the capture as sensitive and recorded the service names separately.

**Reading the result**

I counted three open ports. The scan showed FTP was available. The capture supplied the separate evidence that the login exchange was readable.

## Enumeration
{: #section-5}

The capture shows FTP login fields in readable form. That means access to the diagnostic file also exposed authentication data. I replaced the password in the captured exchange with `PASSWORD`.

### Wireshark · FTP control stream

```text
220 (vsFTPd 3.0.3)
USER nathan
331 Please specify the password.
PASS PASSWORD
230 Login successful.
SYST
215 UNIX Type: L8
```

## Vulnerability Identification
{: #section-6}

The strongest evidence in this room is the packet capture. The Wireshark screenshots show FTP traffic and a login exchange. This explains the impact of exposing another user’s diagnostic capture: the disclosure extends to the contents of the captured session. The screenshots support a confidentiality finding; the shell screenshot below records the two flag reads.

### FTP session · screenshot transcript

```text
┌──(darkman㉿kali)-[~]
└─$ ftp 10.10.10.245
Connected to 10.10.10.245.
220 (vsFTPd 3.0.3)
Name (10.10.10.245:darkman): nathan
331 Please specify the password.
Password: PASSWORD
230 Login successful.
Remote system type is UNIX.
Using binary mode to transfer files.
ftp> ls
229 Entering Extended Passive Mode (|||7904|)
150 Here comes the directory listing.
-rwxrwxr-x    1 1001     1001       964554 Oct 05 06:13 linpeas.sh
drwxr-xr-x    3 1001     1001         4096 Oct 05 06:16 snap
-r--------    1 1001     1001           33 Oct 05 04:11 user.txt
226 Directory send OK.
ftp> getcap linpeas.sh
?Invalid command.
```

### Shell session · screenshot transcript

```text
root@cap:~# whoami
root
root@cap:~# pwd
/home/nathan
root@cap:~# ls
linpeas.sh  snap  user.txt
root@cap:~# cat user.txt
[FLAG REDACTED]
root@cap:~# cd ..
root@cap:/home# cd ..
root@cap:/# cd root
root@cap:/root# ls
root.txt  snap
root@cap:/root# cat root.txt
[FLAG REDACTED]
```

### What the packet list left out

Wireshark showed the FTP commands in separate packets. When I read the TCP stream, the server replies lined up with the requests. The first listing completed successfully, and a second listing requested hidden entries.

```text
LIST
150 Here comes the directory listing.
226 Directory send OK.
LIST -a
150 Here comes the directory listing.
226 Directory send OK.
TYPE I
200 Switching to Binary mode.
```

The final reply marks a change in transfer mode. The control messages remained readable throughout the exchange.

## Flag Summary
{: #section-11}

The shell screenshot shows both user.txt and root.txt returning values. I have withheld both flags.

## Vulnerability Remediation
{: #section-12}

Enforce ownership checks on capture downloads and restrict capture collection and retention.

## Key Takeaways
{: #section-14}

Check ownership on each download and minimize the time that diagnostic captures stay available.

## References
{: #section-15}

Source: HTB room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
