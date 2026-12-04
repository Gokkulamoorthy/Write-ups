# Startup — Write-up

By D4rkMaN · TryHackMe

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Difficulty | Not recorded in the supplied notes |
| Category | Linux, FTP and web application security |
| Target | Startup · authorized lab VM |
| Operating system | Ubuntu Linux · kernel 4.4.0-190-generic x86_64 |
| Date | April 2026, based on the screenshot timestamp |
| Status | Completed, including root access in the lab |

## 2. Objective

Identify the exposed services, determine how their configuration affects access, and explain how weaknesses in file sharing, diagnostic data handling and scheduled execution affected the Linux host.

## 3. Tools Used

| Tool | Purpose |
| --- | --- |
| RustScan | Identify open TCP ports |
| Nmap | Identify service versions and collect service-script observations |
| Searchsploit | Check whether the reported FTP version matched a relevant advisory |
| Gobuster | Identify web directories beyond the maintenance landing page |
| FTP client | Confirm anonymous access and inspect directory permissions |
| Packet capture analysis | Review diagnostic evidence for sensitive information transmitted in cleartext |

## 4. Reconnaissance

### Service version detection

**Objective** Identify the reachable services and decide where further investigation is justified.

**Command**



```
rustscan -a  -- -A
```

**Output** Relevant lines from the scan, with target addresses and keys omitted.



```
PORT   STATE SERVICE VERSION
21/tcp open  ftp     vsftpd 3.0.3
22/tcp open  ssh     OpenSSH 7.2p2 Ubuntu 4ubuntu2.10
80/tcp open  http    Apache httpd 2.4.18 (Ubuntu)
```

**Observation** The HTTP landing page was titled Maintenance. The FTP script reported anonymous access and a writable directory.

**Analysis** These are configuration observations. The service banners alone do not establish exploitability.

**Next step** Compare the FTP listing with the HTTP directory listing to check whether the services share files.

## 5. Enumeration

| Port | Service | Version | Observation |
| --- | --- | --- | --- |
| 21/tcp | FTP | vsftpd 3.0.3 | Anonymous access was accepted. Control and data connections were cleartext, and the listing showed writable storage. |
| 22/tcp | SSH | OpenSSH 7.2p2 Ubuntu 4ubuntu2.10 | Remote administration was reachable. The banner alone did not identify an SSH vulnerability. |
| 80/tcp | HTTP | Apache httpd 2.4.18 (Ubuntu) | The maintenance page exposed little information. Directory enumeration showed files also listed over FTP. |

Comparing both listings mattered because it showed that the write permissions on the FTP side could affect what the web server served.

![Gobuster results for the Startup lab showing a 301 response for the files directory, 200 for index.html and 403 for server-status.](../assets/evidence/startup-directory-enumeration.png)

The directory scan showed a redirect for the files directory. That result explained why the HTTP listing was worth comparing with the FTP listing.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.
- The exported FTP scan reports that anonymous login was accepted.

## 6. Vulnerability Identification

| Finding | Root cause | Observed impact |
| --- | --- | --- |
| Anonymous writable storage exposed over HTTP | Guest-writable content crossed into a web-serving boundary that permitted execution. | Execution as the low-privileged web service identity. |
| Sensitive diagnostic capture accessible to the web service | The web identity could read a capture containing cleartext authentication data. | Exposure of a local account’s credentials. |
| Privileged scheduled task depended on writable content | A task running as root trusted a dependency writable by an unprivileged account. | The scheduled execution crossed the local privilege boundary. |

These findings are configuration and permission issues. The version search did not establish a CVE for the observed access path.

## 7. Exploitation / Initial Access

The anonymous FTP permissions and matching HTTP files made the shared storage the most relevant boundary to investigate. The lab evidence recorded execution with UID 33, the Ubuntu web service account www-data. That identity had limited privileges.

## 8. Post-Exploitation

The web service identity could read incident diagnostics but was denied direct access to a user’s home directory. A packet capture in the incident area contained cleartext authentication data. The capture and its credentials are omitted from the public write-up.

### Identity evidence

- The exported transcript shows the web service identity www-data (UID 33).

## 9. Privilege Escalation

The starting point for this stage was a regular local account. The notes show that a root-owned scheduled task trusted a dependency writable by that account. The observed result was root access. Protected ownership of the scheduler entry alone would not have prevented this issue.

## 10. Pivoting and Internal Network Enumeration

No pivot to another host is documented. The transition between identities took place on the Startup host.

## 11. Flag Summary

| Objective | Status |
| --- | --- |
| Identify the room’s recipe evidence | Completed in the lab |
| Confirm user-level access | Completed in the lab |
| Confirm root-level access | Completed in the lab |

## 12. Vulnerability Remediation

- Disable anonymous write access. Separate writable transfer storage from the web root and prevent uploaded content from executing.
- Restrict packet captures to authorized operators. Remove plaintext authentication, redact captures used for sharing, and rotate any credentials exposed in diagnostic data.
- Run scheduled jobs with the lowest required privileges. Verify ownership and write permissions across every dependency and parent directory.

## 13. Challenges and Troubleshooting

The vsftpd version search surfaced a denial-of-service result, which did not explain the expected access outcome. The notes switched to configuration evidence. Direct access to the user’s home directory failed as www-data, and running the planner manually encountered a file permission error. Those observations helped distinguish low-privilege behavior from scheduled execution.

## 14. Key Takeaways

Correlate evidence across services, treat packet captures as sensitive, and inspect every dependency of a privileged task. Installed versions guide research, while configuration and observed behavior determine impact.

## 15. References

[TryHackMe Startup room](https://tryhackme.com/room/startup)

Source: supplied Startup notes, including the scan transcript and recorded lab observations.

Source: uploaded Notion HTML export, TryHackMe / Startup. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
21/tcp open  ftp     syn-ack ttl 62 vsftpd 3.0.3
| ftp-anon: Anonymous FTP login allowed (FTP code 230)
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 7.2p2 Ubuntu 4ubuntu2.10 (Ubuntu Linux; protocol 2.0)
80/tcp open  http    syn-ack ttl 62 Apache httpd 2.4.18 ((Ubuntu))
|_  Supported Methods: OPTIONS GET HEAD POST
```

```text
uid=33(www-data) gid=33(www-data) groups=33(www-data)
```

## Room images

![Startup chilli pepper artwork](../assets/evidence/tryhackme-startup-2.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a <IP> -- -A
```

Service observations in source order.

```text
21/tcp open  ftp
22/tcp open  ssh
80/tcp open  http
```
