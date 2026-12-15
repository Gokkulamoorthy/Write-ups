---
layout: "room"
title: "Jump"
platform: "TryHackMe"
topic: "Linux host and kernel maintenance"
summary: "FTP and SSH were the two services in the scan. The later Linux transcript provided the host evidence needed to discuss local privileges."
permalink: "/rooms/tryhackme-jump.html"
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Jump |
| Category | Linux host and kernel maintenance |
| Target | Authorized lab environment |

## Objective
{: #section-2}

Review service exposure and local operating system posture.

## Tools Used
{: #section-3}

- **rustscan** — Discover exposed ports

<a id="room-evidence"></a>
<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

**Service scan · command and selected output**

```text
┌──(darkman㉿Man)-[~]
└─$ rustscan -a 10.145.186.179 -- -A
PORT   STATE SERVICE REASON         VERSION
21/tcp open  ftp     syn-ack ttl 62 vsftpd 3.0.5
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 9.6p1 Ubuntu 3ubuntu13.16 (Ubuntu Linux; protocol 2.0)
```

A network banner describes a service build. The local kernel and account observations answer different questions about host security.

### Additional scan output

```text
| ftp-anon: Anonymous FTP login allowed (FTP code 230)
| ftp-syst:
|   STAT:
| FTP server status:
|      Logged in as ftp
|      TYPE: ASCII
|      No session bandwidth limit
|      Session timeout in seconds is 300
|      Control connection is plain text
|      Data connections will be plain text
|      At session startup, client count was 2
|      vsFTPd 3.0.5 - secure, fast, stable
|_End of status
```

## Enumeration
{: #section-5}

| Port | Service | Version |
| --- | --- | --- |
| 21/tcp | ftp | vsftpd 3.0.5 |
| 22/tcp | ssh | OpenSSH 9.6p1 |

- File-transfer access and permissions were relevant to the room’s exposed storage.

### Exported scan observations

- The exported FTP scan reports that anonymous login was accepted.

### FTP listing · terminal excerpt

```text
┌──(darkman㉿Man)-[~]
└─$ ftp 10.145.186.179
Connected to 10.145.186.179.
220 (vsFTPd 3.0.5)
Name (10.145.186.179:darkman): Anonymous
331 Please specify the password.
Password: PASSWORD
230 Login successful.
Remote system type is UNIX.
Using binary mode to transfer files.

ftp> ls
229 Entering Extended Passive Mode (|||46540|)
150 Here comes the directory listing.
-rw-r--r--    1 115      123            59 Sep 12 16:57 test.sh
226 Directory send OK.
```

The final 226 response confirmed the transfer of the directory listing. The server reported a 59-byte file and numeric owner and group IDs.

## Vulnerability Identification
{: #section-6}

The FTP scan explicitly reported that anonymous login was allowed. That was direct evidence about access policy. SSH was also reachable. Later notes considered a kernel advisory, but the CVE reference alone does not establish the host’s patch status. The transcript contains a flag-file reference and flag-format evidence; the value is omitted.

### Home directory and file reads

```text
recon_user@tryhackme-2404:~$ cat flag.txt
cat flag.txt
[FLAG REDACTED]

recon_user@tryhackme-2404:/home$ ls
ls
dev_user
monitor_user
ops_user
recon_user
ubuntu
recon_user@tryhackme-2404:/home$ cd dev_user
cd dev_user
recon_user@tryhackme-2404:/home/dev_user$ ls
ls
flag.txt
recon_user@tryhackme-2404:/home/dev_user$ cat flag.txt
cat flag.txt
[FLAG REDACTED]

dev_user@tryhackme-2404:~$ ls
ls
flag.txt
dev_user@tryhackme-2404:~$ cat flag.txt
cat flag.txt
[FLAG REDACTED]

monitor_user@tryhackme-2404:/$ cat /home/monitor_user/flag.txt
cat /home/monitor_user/flag.txt
[FLAG REDACTED]

monitor_user@tryhackme-2404:/$ ls /opt/app
ls /opt/app
data
deploy_helper.sh

ops_user@tryhackme-2404:~$ cat flag.txt
cat flag.txt
[FLAG REDACTED]
```

## Flag Summary
{: #section-11}

The transcript shows flag files in four user directories. Flag values are redacted.

## Vulnerability Remediation
{: #section-12}

Verify the running kernel against vendor advisories, apply security updates, and reboot into the fixed build when required.

## Key Takeaways
{: #section-14}

Keep host patch evidence separate from software versions reported by network services.

## References
{: #section-15}

Source: TryHackMe room notes in the original Notion CTF archive.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
