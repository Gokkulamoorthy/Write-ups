# Cap — Write-up

By D4rkMaN · HTB

## Room walkthrough

The strongest evidence in this room is the packet capture. The Wireshark screenshots show FTP traffic and a login exchange. This explains the impact of exposing another user’s diagnostic capture: the disclosure extends to the contents of the captured session. The screenshots support a confidentiality finding; the export does not independently document a flag capture in prose.

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | HTB |
| Room | Cap |
| Category | Network diagnostics |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Review visibility of diagnostic data.

## 3. Tools Used

Tools are not independently identified in this text extract.

## 4. Reconnaissance

### Enumeration

The notes begin with enumeration and turn to exposed diagnostic data. Packet captures matter because they can contain traffic that was never intended for the application's ordinary users.

Scope is limited to the room’s designated environment.

## 5. Enumeration

Service details are not included in the public evidence.

## 6. Vulnerability Identification

### Assessment and reasoning

Check whether access to diagnostic artifacts follows record ownership and whether captures can disclose secrets.

Packet captures can disclose sensitive traffic when diagnostic artifacts are exposed.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The public evidence supports a diagnostic-data finding. It does not establish a specific flag result.

## 12. Vulnerability Remediation

Enforce ownership checks on capture downloads and restrict capture collection and retention.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Network diagnostics should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: HTB room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, HTB / Cap. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Notion scan evidence

Command transcribed from the room screenshot.

```text
nmap -Pn 10.10.10.245
```

Service observations in source order.

```text
21/tcp open ftp
22/tcp open ssh
80/tcp open http
```
