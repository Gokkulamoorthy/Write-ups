---
layout: "room"
title: "Startup"
platform: "TryHackMe"
topic: "Linux, FTP and web application security"
summary: "The same filenames appeared in the FTP and web listings. That overlap explained why a writable directory mattered to the web application."
permalink: "/rooms/tryhackme-startup.html"
featured: 1
---

**On this page**

* Contents
{:toc .toc}

## Lab Overview
{: #section-1}

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Difficulty | Not recorded in the supplied notes |
| Category | Linux, FTP and web application security |
| Target | Startup · authorized lab VM |
| Operating system | Ubuntu Linux · kernel 4.4.0-190-generic x86_64 |
| Date | April 2026, based on the screenshot timestamp |
| Status | Completed, including root access in the lab |

![Startup chilli pepper artwork](../assets/evidence/tryhackme-startup-2.webp)

## Objective
{: #section-2}

Identify the exposed services, determine how their configuration affects access, and explain how weaknesses in file sharing, diagnostic data handling and scheduled execution affected the Linux host.

## Tools Used
{: #section-3}

| Tool | Purpose |
| --- | --- |
| RustScan | Identify open TCP ports |
| Nmap | Identify service versions and collect service-script observations |
| Searchsploit | Check whether the reported FTP version matched a relevant advisory |
| Gobuster | Identify web directories beyond the maintenance landing page |
| FTP client | Confirm anonymous access and inspect directory permissions |
| Packet capture analysis | Review diagnostic evidence for sensitive information transmitted in cleartext |

<a id="notion-scan"></a>

## Reconnaissance
{: #section-4}

### Service version detection

**Objective** Identify the reachable services and decide where further investigation is justified.

**Service scan · command and selected output**

```text
rustscan -a <IP> -- -A
PORT   STATE SERVICE VERSION
21/tcp open  ftp     vsftpd 3.0.3
22/tcp open  ssh     OpenSSH 7.2p2 Ubuntu 4ubuntu2.10
80/tcp open  http    Apache httpd 2.4.18 (Ubuntu)
```

**Observation** The HTTP landing page was titled Maintenance. The FTP script reported anonymous access and a writable directory.

**Analysis** These are configuration observations. The service banners alone do not establish exploitability.

**Next step** Compare the FTP listing with the HTTP directory listing to check whether the services share files.

### Additional scan output

```text
| ftp-syst:
|   STAT:
| FTP server status:
|      Logged in as ftp
|      TYPE: ASCII
|      No session bandwidth limit
|      Session timeout in seconds is 300
|      Control connection is plain text
|      Data connections will be plain text
|      At session startup, client count was 1
|      vsFTPd 3.0.3 - secure, fast, stable
|_End of status
| ftp-anon: Anonymous FTP login allowed (FTP code 230)
|_http-title: Maintenance
|_http-server-header: Apache/2.4.18 (Ubuntu)
| http-methods:
|_  Supported Methods: OPTIONS GET HEAD POST
```

## Enumeration
{: #section-5}

FTP version seems interesting, so I searched vulnerabilities for vsftpd 3.0.3

I got Remote Denial of Service, but we need RCE (Remote Code Execution)

Then I searched online, but I didn’t get proper RCE, so moving to the next approach.

| Port | Service | Version | Observation |
| --- | --- | --- | --- |
| 21/tcp | FTP | vsftpd 3.0.3 | Anonymous access was accepted. Control and data connections were cleartext, and the listing showed writable storage. |
| 22/tcp | SSH | OpenSSH 7.2p2 Ubuntu 4ubuntu2.10 | Remote administration was reachable. The banner alone did not identify an SSH vulnerability. |
| 80/tcp | HTTP | Apache httpd 2.4.18 (Ubuntu) | The maintenance page exposed little information. Directory enumeration showed files also listed over FTP. |

Comparing both listings mattered because it showed that the write permissions on the FTP side could affect what the web server served.

The directory scan showed a redirect for the files directory. That result explained why the HTTP listing was worth comparing with the FTP listing.

- The exported FTP scan reports that anonymous login was accepted.

### Directory responses
{: #room-evidence}

![Gobuster results for the Startup lab showing a 301 response for the files directory, 200 for index.html and 403 for server-status.](../assets/evidence/startup-directory-enumeration.webp)

Got /files. Here we see the file presented in the FTP.

### FTP permissions · terminal excerpt

```text
┌──(darkman㉿Man)-[~/CTF/Rooms/Startup]
└─$ ftp 10.48.163.85
Connected to 10.48.163.85.
220 (vsFTPd 3.0.3)
Name (10.48.163.85:darkman): anonymous
331 Please specify the password.
Password: PASSWORD
230 Login successful.
Remote system type is UNIX.
Using binary mode to transfer files.
ftp> ls
229 Entering Extended Passive Mode (|||35278|)
150 Here comes the directory listing.
drwxrwxrwx    2 65534    65534        4096 Nov 12  2020 ftp
-rw-r--r--    1 0        0          251631 Nov 12  2020 important.jpg
-rw-r--r--    1 0        0             208 Nov 12  2020 notice.txt
ftp> get notice.txt
local: notice.txt remote: notice.txt
229 Entering Extended Passive Mode (|||7276|)
150 Opening BINARY mode data connection for notice.txt (208 bytes).
100% |********************************************************************************|   208      875.53 KiB/s    00:00 ETA
226 Transfer complete.
208 bytes received in 00:00 (7.66 KiB/s)

ftp> ls -la
229 Entering Extended Passive Mode (|||41488|)
150 Here comes the directory listing.
drwxrwxrwx    2 65534    65534        4096 Nov 12  2020 .
drwxr-xr-x    3 65534    65534        4096 Nov 12  2020 ..
226 Directory send OK.
```

The ftp directory had write permission for everyone. The two regular files had different permissions, so I recorded the directory mode separately.

## Vulnerability Identification
{: #section-6}

| Finding | Root cause | Observed impact |
| --- | --- | --- |
| Anonymous writable storage exposed over HTTP | Guest-writable content crossed into a web-serving boundary that permitted execution. | Execution as the low-privileged web service identity. |
| Sensitive diagnostic capture accessible to the web service | The web identity could read a capture containing cleartext authentication data. | Exposure of a local account’s credentials. |
| Privileged scheduled task depended on writable content | A task running as root trusted a dependency writable by an unprivileged account. | The scheduled execution crossed the local privilege boundary. |

These findings are configuration and permission issues. The version search did not establish a CVE for the observed access path.

## Exploitation / Initial Access
{: #section-7}

The anonymous FTP permissions and matching HTTP files made the shared storage the most relevant boundary to investigate. The lab evidence recorded execution with UID 33, the Ubuntu web service account www-data. That identity had limited privileges.

## Post-Exploitation
{: #section-8}

The web service identity could read incident diagnostics but was denied direct access to a user’s home directory. A packet capture in the incident area contained cleartext authentication data. The capture and its credentials are omitted from the public write-up.

### Identity evidence

```text
uid=33(www-data) gid=33(www-data) groups=33(www-data)
```

## Privilege Escalation
{: #section-9}

The starting point for this stage was a regular local account. The notes show that a root-owned scheduled task trusted a dependency writable by that account. The observed result was root access. Protected ownership of the scheduler entry alone would not have prevented this issue.

### Filesystem and permissions

```text
$ ls
bin
boot
dev
etc
home
incidents
initrd.img
initrd.img.old
lib
lib64
lost+found
media
mnt
opt
proc
recipe.txt
root
run
sbin
snap
srv
sys
tmp
usr
vagrant
var
vmlinuz
vmlinuz.old
$ ls -la
total 100
drwxr-xr-x  25 root     root      4096 Apr  9 15:48 .
drwxr-xr-x  25 root     root      4096 Apr  9 15:48 ..
drwxr-xr-x   2 root     root      4096 Sep 25  2020 bin
drwxr-xr-x   3 root     root      4096 Sep 25  2020 boot
drwxr-xr-x  16 root     root      3560 Apr  9 15:48 dev
drwxr-xr-x  96 root     root      4096 Nov 12  2020 etc
drwxr-xr-x   3 root     root      4096 Nov 12  2020 home
drwxr-xr-x   2 www-data www-data  4096 Nov 12  2020 incidents
lrwxrwxrwx   1 root     root        33 Sep 25  2020 initrd.img -> boot/initrd.img-4.4.0-190-generic
lrwxrwxrwx   1 root     root        33 Sep 25  2020 initrd.img.old -> boot/initrd.img-4.4.0-190-generic
drwxr-xr-x  22 root     root      4096 Sep 25  2020 lib
drwxr-xr-x   2 root     root      4096 Sep 25  2020 lib64
drwx------   2 root     root     16384 Sep 25  2020 lost+found
drwxr-xr-x   2 root     root      4096 Sep 25  2020 media
drwxr-xr-x   2 root     root      4096 Sep 25  2020 mnt
drwxr-xr-x   2 root     root      4096 Sep 25  2020 opt
dr-xr-xr-x 122 root     root         0 Apr  9 15:48 proc
-rw-r--r--   1 www-data www-data   136 Nov 12  2020 recipe.txt
drwx------   4 root     root      4096 Nov 12  2020 root
drwxr-xr-x  25 root     root       900 Apr  9 17:08 run
drwxr-xr-x   2 root     root      4096 Sep 25  2020 sbin
drwxr-xr-x   2 root     root      4096 Nov 12  2020 snap
drwxr-xr-x   3 root     root      4096 Nov 12  2020 srv
dr-xr-xr-x  13 root     root         0 Apr  9 15:48 sys
drwxrwxrwt   7 root     root      4096 Apr  9 17:39 tmp
drwxr-xr-x  10 root     root      4096 Sep 25  2020 usr
drwxr-xr-x   2 root     root      4096 Nov 12  2020 vagrant
drwxr-xr-x  14 root     root      4096 Nov 12  2020 var
lrwxrwxrwx   1 root     root        30 Sep 25  2020 vmlinuz -> boot/vmlinuz-4.4.0-190-generic
lrwxrwxrwx   1 root     root        30 Sep 25  2020 vmlinuz.old -> boot/vmlinuz-4.4.0-
$ ls home/lennie
ls: cannot open directory 'home/lennie': Permission denied

$ ls -ls
total 32
32 -rwxr-xr-x 1 www-data www-data 31224 Nov 12  2020 suspicious.pcapng

lennie@startup:~/scripts$ ls
planner.sh  startup_list.txt
```

### Why the planner printed Done!

```text
lennie@startup:~/scripts$ sh planner.sh
sh planner.sh
planner.sh: 2: planner.sh: cannot create /home/lennie/scripts/startup_list.txt: Permission denied
Done!
lennie@startup:~/scripts$ cat /etc/print.sh
cat /etc/print.sh
#!/bin/bash
echo "Done!"
```

The write to `startup_list.txt` failed. The final message came from `print.sh`, which printed it unconditionally. I couldn’t use that message as proof that the list had been updated.

### Recorded file reads

The export contains the commands below without their results.

```text
cat home/lennie/user.txt

root@startup:~# cat /root/root.txt
cat /root/root.txt
```

### What the capture recorded

Several attempts in the captured terminal session ended with the same response.

```text
Sorry, try again.
```

The failed attempts mattered because the capture recorded user input even when authentication failed. I kept the repeated error and removed the input values.

## Flag Summary
{: #section-11}

| Objective | Status |
| --- | --- |
| Identify the room’s recipe evidence | Completed in the lab |
| Confirm user-level access | Completed in the lab |
| Confirm root-level access | Completed in the lab |

## Vulnerability Remediation
{: #section-12}

- Disable anonymous write access. Separate writable transfer storage from the web root and prevent uploaded content from executing.
- Restrict packet captures to authorized operators. Remove plaintext authentication, redact captures used for sharing, and rotate any credentials exposed in diagnostic data.
- Run scheduled jobs with the lowest required privileges. Verify ownership and write permissions across every dependency and parent directory.

## Challenges and Troubleshooting
{: #section-13}

The vsftpd version search surfaced a denial-of-service result, which did not explain the expected access outcome. The notes switched to configuration evidence. Direct access to the user’s home directory failed as www-data, and running the planner manually encountered a file permission error. Those observations helped distinguish low-privilege behavior from scheduled execution.

## Key Takeaways
{: #section-14}

Correlate evidence across services, treat packet captures as sensitive, and inspect every dependency of a privileged task. Installed versions guide research, while configuration and observed behavior determine impact.

## References
{: #section-15}

[TryHackMe Startup room](https://tryhackme.com/room/startup)

Source: supplied Startup notes, including the scan transcript and recorded lab observations.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.
