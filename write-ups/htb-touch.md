# Touch — Write-up

By D4rkMaN · HTB

## Room walkthrough

The service scan showed two HTTP endpoints alongside Windows management services. The device-status response identified the firmware and online state, and the dashboard screenshots recorded both online and offline devices. Those observations explain what the kiosk exposed. The Windows permissions output separately documents which accounts could modify application files. Treat these as distinct findings on the same host.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | HTB |
| Room | Touch |
| Category | Web application |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review how the web service exposes application functionality.

## 3. Tools Used

- **rustscan** — Discover exposed ports
- **ffuf** — Review web discovery results

## 4. Reconnaissance

### Enumeration

The recorded scan distinguished RPC, Remote Desktop and HTTP endpoints. The service mix gave a reason to review both remote administration and the separate HTTP surface.

**Objective** Identify the services observed in the lab scan.

**Output** Normalized excerpt from the room notes.



```
PORT         SERVICE              VERSION
135/tcp      msrpc                
3389/tcp     ms-wbt-server        
5985/tcp     http                 Microsoft HTTPAPI httpd 2.0
8443/tcp     http                 Microsoft HTTPAPI httpd 2.0
```

**Observation** 4 distinct open port/protocol entries were recorded.

**Analysis** Review how the web service exposes application functionality. The result is a record of service exposure.

**Next step** Use the service observations to scope the configuration review below.

## 5. Enumeration

| Port | Service | Version |
| --- | --- | --- |
| 135/tcp | msrpc | Version not shown |
| 3389/tcp | ms-wbt-server | Version not shown |
| 5985/tcp | http | Microsoft HTTPAPI httpd 2.0 |
| 8443/tcp | http | Microsoft HTTPAPI httpd 2.0 |


- RPC was reachable. The scan output alone does not establish interface permissions.
- HTTP provided an application surface for further review. Where HTTP appears on multiple ports, the notes may describe different endpoints.

### Exported scan observations

- The exported HTTP scan records [GET, HEAD, OPTIONS, POST]. These are observed method advertisements for the scanned endpoints.

## 6. Vulnerability Identification

### Assessment and reasoning

The notes mention web enumeration alongside Windows services. Keep the results tied to their respective ports so assumptions about one endpoint do not carry over to another.

HTTP discovery establishes the application surface. The public evidence does not establish a specific root cause.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The notes reference a root objective. A reference alone does not establish capture.

## 12. Vulnerability Remediation

Review HTTP routes and access controls. Confirm that sensitive functions require the intended privileges.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

An exposed HTTP service identifies an assessment surface. Application behavior and authorization determine the impact.

## 15. References

Source: HTB room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, HTB / Touch. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Source transcript excerpts

Selected lines from the uploaded room export. Each block comes from a separate transcript in the source.

```text
PORT     STATE SERVICE       REASON          VERSION
135/tcp  open  msrpc
3389/tcp open  ms-wbt-server
5985/tcp open  http
8443/tcp open  http
|_  Supported Methods: GET HEAD POST OPTIONS
```

## Room images

![Touch device status response showing its firmware and online state](../assets/evidence/htb-touch-24.webp)

![Touch dashboard showing online devices](../assets/evidence/htb-touch-25.webp)

![Touch self-check-in kiosk screen](../assets/evidence/htb-touch-26.webp)

![Touch dashboard showing an offline scanner and printer](../assets/evidence/htb-touch-27.webp)

![Touch kiosk scanner error](../assets/evidence/htb-touch-28.webp)

![Touch assessment summary showing configuration and hardening findings](../assets/evidence/htb-touch-32.webp)

![Touch Windows directory permissions output](../assets/evidence/htb-touch-38.webp)

## Notion scan evidence

Recorded scan command; punctuation follows the notes.

```text
rustscan -a 10.129.3.207 -- -A
```

Service observations in source order.

```text
135/tcp  open  msrpc
3389/tcp open  ms-wbt-server
5985/tcp open  http
8443/tcp open  http
```
