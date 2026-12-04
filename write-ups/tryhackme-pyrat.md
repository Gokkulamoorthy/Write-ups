# Pyrat — Write-up

By D4rkMaN · TryHackMe

## Room walkthrough

The service inventory showed SSH on port 22 and a possible HTTP service on port 8000. The notes discuss a Python service, making application behavior more informative than the scanner’s tentative protocol label. The useful security question is which operations the service accepts and which privileges its process has. The public evidence does not establish the final flag outcome.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | TryHackMe |
| Room | Pyrat |
| Category | Python service and access controls |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review the behavior and permissions of the exposed service.

## 3. Tools Used

Netcat (`nc`) was used for the recorded TCP connection. The scan output was preserved without its command line.

## 4. Reconnaissance

### Service scan result
The export starts at the output header. The scanner invocation and its options were not recorded.
```text
PORT     STATE SERVICE  REASON         VERSION
22/tcp   open  ssh      syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.13 (Ubuntu Linux; protocol 2.0)
8000/tcp open  http-alt syn-ack ttl 62 SimpleHTTP/0.6 Python/3.11.2
|_http-server-header: SimpleHTTP/0.6 Python/3.11.2
|_  Supported Methods: GET HEAD POST OPTIONS
```
### Command recorded in the lab
```bash
nc 10.145.167.5 8000 -v
```
### Result
```text
pyrat.thm [10.145.167.5] 8000 (?) open
```
This confirmed that the client could open a TCP connection. The scan also recorded the response `name 'GET' is not defined` to an HTTP probe. That response was the reason to investigate the application behind the port label.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 22/tcp | ssh | OpenSSH 8.2p1 |
| 8000/tcp | http-alt | SimpleHTTP/0.6 Python/3.11.2 |


- SSH mapped an administrative access surface. Its presence alone did not establish a weakness.
- The scan identified a possible alternate HTTP endpoint.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The service's authentication and authorization decisions matter independently of which protocol the scanner guessed.

The notes discuss a Python service. Its security depends on authenticating operations and constraining what the service identity can access.

## 7. Exploitation / Initial Access

The later transcript shows an interactive session under the web service account. The public record retains the resulting identity and permission evidence.

## 8. Post-Exploitation

### Recorded session output
```text
bash: /root/.bashrc: Permission denied
www-data@ip-10-145-167-5:~$
```
The prompt identifies the session as `www-data`. The shell reported a permission error when reading the root account’s startup file.

## 9. Privilege Escalation

The supplied transcript ends at the `www-data` prompt. It contains no subsequent identity check showing elevated privileges.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The published evidence does not confirm a flag result.

## 12. Vulnerability Remediation

Isolate the process and review access checks and logging for privileged operations.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Python service and access controls should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, TryHackMe / Pyrat. The write-up uses text evidence from that room.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT     STATE SERVICE  REASON         VERSION
22/tcp   open  ssh      syn-ack ttl 62 OpenSSH 8.2p1 Ubuntu 4ubuntu0.13 (Ubuntu Linux; protocol 2.0)
8000/tcp open  http-alt
|_  Supported Methods: GET HEAD POST OPTIONS
```

## Notion scan evidence

Service observations in source order.

```text
22/tcp   open  ssh
8000/tcp open  http-alt
```
