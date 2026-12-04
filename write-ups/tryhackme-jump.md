# Jump — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

The FTP scan explicitly reported that anonymous login was allowed. That was direct evidence about access policy. SSH was also reachable. Later notes considered a kernel advisory, but the CVE reference alone does not establish the host’s patch status. The transcript contains a flag-file reference and flag-format evidence; the value is omitted.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Jump |
| Category | Linux host and kernel maintenance |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review service exposure and local operating system posture.

## 3. Tools Used

- **rustscan** — Discover exposed ports

## 4. Reconnaissance

### Enumeration

The notes start with FTP and SSH discovery. The later host review references a Linux kernel advisory.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
21/tcp       ftp                  vsftpd 3.0.5
22/tcp       ssh                  OpenSSH 9.6p1
```

**Observation** 2 distinct open port/protocol entries were recorded.

**Analysis** Review service exposure and local operating system posture. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 21/tcp | ftp | vsftpd 3.0.5 |
| 22/tcp | ssh | OpenSSH 9.6p1 |


- File-transfer access and permissions were relevant to the room’s exposed storage.
- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.

### Exported scan observations

- The exported FTP scan reports that anonymous login was accepted.

## 6. Vulnerability Identification

### Assessment and reasoning

The kernel reference is a research lead. Verify the running build and maintenance status before interpreting it as a confirmed vulnerability.

The notes reference CVE-2025-38236. A CVE reference in a lab does not establish affected versions or patch status by itself.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The source records a flag-format value and a flag-file reference. The value is redacted.

## 12. Vulnerability Remediation

Verify the running kernel against vendor advisories, apply security updates, and reboot into the fixed build when required.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Linux host and kernel maintenance should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Jump. The write-up uses text evidence from that room.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT   STATE SERVICE REASON         VERSION
21/tcp open  ftp     syn-ack ttl 62 vsftpd 3.0.5
| ftp-anon: Anonymous FTP login allowed (FTP code 230)
22/tcp open  ssh     syn-ack ttl 62 OpenSSH 9.6p1 Ubuntu 3ubuntu13.16 (Ubuntu Linux; protocol 2.0)
```

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.145.186.179 -- -A
```

Service observations in source order.

```text
21/tcp open  ftp
22/tcp open  ssh
```
