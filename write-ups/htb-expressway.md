# Expressway — Write-up

By D4rkMaN · HTB

## 1. Lab Overview

| Parameter | Details |
| --- | --- |
| Platform | HTB |
| Room | Expressway |
| Category | Linux privilege management |
| Target | Authorized lab environment |
| Difficulty and date | Not established in this extract |

## 2. Objective

Assess exposed services and local privilege boundaries.

## 3. Tools Used

Tools are not independently identified in this text extract.

## 4. Reconnaissance

### Enumeration

The notes start by mapping network exposure before moving to the local sudo package. Once examining local privileges, package identity and vendor patch status become more important than the remote service banners.

Scope is limited to the room’s designated environment.

## 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

## 6. Vulnerability Identification

### Assessment and reasoning

CVE-2025-32463 is the issue named in the notes. Review the installed sudo build and the root-level trust boundary.

The notes identify CVE-2025-32463 in sudo. Local privilege impact depends on the installed build and vendor patch status.

## 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

## 8. Post-Exploitation

Post-access evidence is retained in the source notes.

## 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

## 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

## 11. Flag Summary

The source extract identifies the local privilege finding. It does not independently confirm a flag outcome.

## 12. Vulnerability Remediation

Update sudo using vendor packages and verify the installed build and sudo policy.

## 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

## 14. Key Takeaways

Linux privilege management should be assessed using evidence that ties the observed configuration to its security impact.

## 15. References

Source: HTB room notes in the original Notion CTF archive.

Source: uploaded Notion HTML export, HTB / Expressway. The write-up uses text evidence from that room and omits unreviewed figures.

## Disclaimer

This assessment was conducted in an authorized educational lab environment for cybersecurity learning purposes.

## Room images

![Expressway TCP scan showing SSH on port 22](../assets/evidence/htb-expressway-16.webp)

## Notion scan evidence

Service observations in source order.

```text
Port 500 open isakmp - Internet Key Exchange (IKE) protocol in IPsec VPNs
```
