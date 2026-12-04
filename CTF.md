# CTF write-ups

## Cap · HTB

[Open the room page](rooms/htb-cap.html)

### 1. Lab Overview

HTB · Authorized educational lab · Network diagnostics.

### 2. Objective

Review visibility of diagnostic data.

### 3. Tools Used

No diagnostic tool is identified in this public summary.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Service details are not included in the public evidence.

### 6. Vulnerability Identification

Packet captures can disclose sensitive traffic when diagnostic artifacts are exposed.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Enforce ownership checks on capture downloads and restrict capture collection and retention.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Network diagnostics should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: HTB room notes in the original Notion CTF archive.

## Expressway · HTB

[Open the room page](rooms/htb-expressway.html)

### 1. Lab Overview

HTB · Authorized educational lab · Linux privilege management.

### 2. Objective

Assess exposed services and local privilege boundaries.

### 3. Tools Used

No diagnostic tool is identified in this public summary.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

The notes identify CVE-2025-32463 in sudo. Local privilege impact depends on the installed build and vendor patch status.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Update sudo using vendor packages and verify the installed build and sudo policy.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Linux privilege management should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: HTB room notes in the original Notion CTF archive.

## Touch · HTB

[Open the room page](rooms/htb-touch.html)

### 1. Lab Overview

HTB · Authorized educational lab · Web application.

### 2. Objective

Review how the web service exposes application functionality.

### 3. Tools Used

Tools named in the notes: RustScan.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP.

### 6. Vulnerability Identification

HTTP discovery establishes the application surface. The public evidence does not establish a specific root cause.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Review HTTP routes and access controls. Confirm that sensitive functions require the intended privileges.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

An exposed HTTP service identifies an assessment surface. Application behavior and authorization determine the impact.

### 15. References

Source: HTB room notes in the original Notion CTF archive.

## Lookup · TryHackMe

[Open the room page](rooms/tryhackme-lookup.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Web and Linux services.

### 2. Objective

Map the HTTP and SSH services and assess trust boundaries.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

HTTP and SSH serve distinct application and administrative roles. A service listing alone cannot establish a vulnerability.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Review application access controls and restrict SSH to approved users and networks.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Web and Linux services should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Startup · TryHackMe

[Open the room page](rooms/tryhackme-startup.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · File transfer and scheduled tasks.

### 2. Objective

Examine the relationship between file transfer, the web application and scheduled execution.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, FTP, SSH.

### 6. Vulnerability Identification

Writable file-transfer locations and scheduled jobs can cross trust boundaries when ownership and execution paths overlap.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Restrict uploads, separate writable and executable directories, and audit job ownership and permissions.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

File transfer and scheduled tasks should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Team · TryHackMe

[Open the room page](rooms/tryhackme-team.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · File access and task permissions.

### 2. Objective

Assess web file handling and the privileges of scheduled tasks.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, FTP, SSH.

### 6. Vulnerability Identification

The notes identify local file inclusion and discuss privileged jobs. File access and task integrity require separate controls.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Allowlist application file identifiers and remove untrusted write access from privileged jobs and their parent directories.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

File access and task permissions should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## RootMe · TryHackMe

[Open the room page](rooms/tryhackme-rootme.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Upload handling and local privileges.

### 2. Objective

Assess whether uploads and elevated executables preserve privilege boundaries.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

An upload feature can create code execution risk when storage and execution are combined. Elevated file permissions increase local impact.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Store uploads outside executable paths and review SUID assignments against an approved baseline.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Upload handling and local privileges should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Pickle Rick · TryHackMe

[Open the room page](rooms/tryhackme-pickle-rick.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Web application and sudo.

### 2. Objective

Assess web exposure and local administrative permissions.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

The notes cover HTTP, SSH and sudo. Web service accounts should have tightly constrained administrative rights.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Review web authorization and remove broad sudo permissions from service accounts.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Web application and sudo should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Daily Bugle · TryHackMe

[Open the room page](rooms/tryhackme-daily-bugle.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Joomla and database security.

### 2. Objective

Review the web stack and the consequences of database exposure.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, FTP, SSH, MySQL.

### 6. Vulnerability Identification

The notes identify Joomla SQL injection under CVE-2017-8917. A database query boundary failure can expose application data.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Upgrade Joomla, review credential exposure, and enforce least privilege for application database accounts.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Joomla and database security should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Lo-Fi · TryHackMe

[Open the room page](rooms/tryhackme-lo-fi.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Local file inclusion.

### 2. Objective

Review how the web application handles requests for files.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

Local file inclusion indicates that a request can reach files outside the intended application resource set.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Map input to fixed resource identifiers and limit filesystem permissions of the web service.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Local file inclusion should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Basic Pentesting · TryHackMe

[Open the room page](rooms/tryhackme-basic-pentesting.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · SMB and host access.

### 2. Objective

Review file-sharing exposure and separation from host access.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH, SMB.

### 6. Vulnerability Identification

SMB share permissions affect information disclosure. Host access and administrative privileges require independent validation.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Restrict guest access, review share and filesystem ACLs, and audit host authentication.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

SMB and host access should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Wonderland · TryHackMe

[Open the room page](rooms/tryhackme-wonderland.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Linux privilege boundaries.

### 2. Objective

Review local execution under different user privileges.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

The notes cover sudo, SUID and Python. Privileged execution can inherit untrusted paths or dependencies.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Review sudo and SUID inventory and ensure elevated programs load trusted dependencies from protected directories.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Linux privilege boundaries should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Attacktive Directory · TryHackMe

[Open the room page](rooms/tryhackme-attacktive-directory.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Active Directory authentication.

### 2. Objective

Review directory services and Kerberos account settings.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SMB, LDAP, Kerberos, WinRM, IIS.

### 6. Vulnerability Identification

The notes discuss accounts without Kerberos preauthentication. Such configurations make certain account secrets more exposed to offline guessing.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Require Kerberos preauthentication where supported, use strong account secrets, and monitor authentication events.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Active Directory authentication should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## K2 · TryHackMe

[Open the room page](rooms/tryhackme-k2.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Multi-stage lab.

### 2. Objective

Review how exposed services and configuration affect boundaries across lab stages.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH, LDAP, Kerberos, MySQL.

### 6. Vulnerability Identification

The notes mention database, web and directory services. Track exposure and privilege separately for each stage.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Restrict service reachability, protect database configuration and review account permissions by stage.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Multi-stage lab should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## The Great Disappearing Act · TryHackMe

[Open the room page](rooms/tryhackme-the-great-disappearing-act.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Linux application and host controls.

### 2. Objective

Review the relationship between the exposed application and host privileges.

### 3. Tools Used

No diagnostic tool is identified in this public summary.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH, Kerberos.

### 6. Vulnerability Identification

The notes cover HTTP, SSH and sudo. The public evidence here supports a review of the application-to-host boundary.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Restrict administrative access and periodically audit the rights assigned to application identities.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Linux application and host controls should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Pyrat · TryHackMe

[Open the room page](rooms/tryhackme-pyrat.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Python service and access controls.

### 2. Objective

Review the behavior and permissions of the exposed service.

### 3. Tools Used

No diagnostic tool is identified in this public summary.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

The notes discuss a Python service. Its security depends on authenticating operations and constraining what the service identity can access.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Isolate the process and review access checks and logging for privileged operations.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Python service and access controls should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Easy Peasy · TryHackMe

[Open the room page](rooms/tryhackme-easy-peasy.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Web exposure and scheduled jobs.

### 2. Objective

Review the web service and integrity of scheduled execution.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

Privileged scheduled execution becomes unsafe when a lower-privileged identity can change a job or dependency.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Restrict job permissions, review parent directory ownership and monitor changes to scheduling configuration.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Web exposure and scheduled jobs should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Recruit · TryHackMe

[Open the room page](rooms/tryhackme-recruit.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Web and SSH exposure.

### 2. Objective

Distinguish the public application surface from remote administration.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

The notes show HTTP and SSH discovery. Tool references and open services alone do not confirm a root cause.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Review application route authorization and limit SSH network reachability.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Web and SSH exposure should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Support · TryHackMe

[Open the room page](rooms/tryhackme-support.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Web and remote administration.

### 2. Objective

Map the services described in the lab notes and review access controls.

### 3. Tools Used

Tools named in the notes: RustScan.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

The notes identify HTTP and SSH. The public record here does not establish a specific vulnerability.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Restrict administration, harden authentication and review service logs for unusual access.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Web and remote administration should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Jump · TryHackMe

[Open the room page](rooms/tryhackme-jump.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Linux host and kernel maintenance.

### 2. Objective

Review service exposure and local operating system posture.

### 3. Tools Used

Tools named in the notes: RustScan.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, FTP, SSH.

### 6. Vulnerability Identification

The notes reference CVE-2025-38236. A CVE reference in a lab does not establish affected versions or patch status by itself.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Verify the running kernel against vendor advisories, apply security updates, and reboot into the fixed build when required.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Linux host and kernel maintenance should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Jump Windows · TryHackMe

[Open the room page](rooms/tryhackme-jump-windows.html)

### 1. Lab Overview

TryHackMe · Authorized educational lab · Windows network services.

### 2. Objective

Review HTTP and SMB service exposure and authentication.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SMB.

### 6. Vulnerability Identification

The notes mention NTLM and SMB. Signing, authentication policy and network reachability shape exposure.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Require SMB signing where supported, constrain NTLM where feasible and restrict service reachability.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Windows network services should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: TryHackMe room notes in the original Notion CTF archive.

## Aftermath · Hack Smarter

[Open the room page](rooms/hack-smarter-aftermath.html)

### 1. Lab Overview

Hack Smarter · Authorized educational lab · Roundcube webmail.

### 2. Objective

Review webmail application exposure and host privileges.

### 3. Tools Used

Tools named in the notes: RustScan.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

The notes reference CVE-2025-49113 in Roundcube. Treat exposed webmail as a sensitive authentication and session boundary.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Apply the vendor’s Roundcube update and review webmail logs and host permissions.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Roundcube webmail should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: Hack Smarter room notes in the original Notion CTF archive.

## MaritiniAD · Hack Smarter

[Open the room page](rooms/hack-smarter-maritiniad.html)

### 1. Lab Overview

Hack Smarter · Authorized educational lab · Directory and management services.

### 2. Objective

Review directory, file-sharing and remote management exposure.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SMB, LDAP, Kerberos, WinRM.

### 6. Vulnerability Identification

The notes discuss Kerberos, LDAP, SMB and WinRM. Each exposes a distinct identity or management boundary.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Audit delegated privileges, constrain WinRM, enforce appropriate SMB protections and review LDAP access policy.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Directory and management services should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: Hack Smarter room notes in the original Notion CTF archive.

## Dark · Hack Smarter

[Open the room page](rooms/hack-smarter-dark.html)

### 1. Lab Overview

Hack Smarter · Authorized educational lab · WordPress and host security.

### 2. Objective

Review the CMS, installed components and host execution boundaries.

### 3. Tools Used

Tools named in the notes: RustScan, Nmap.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SSH.

### 6. Vulnerability Identification

The notes list several candidate advisories. Evaluate each against the installed component and version before assigning a finding.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Update WordPress and extensions, remove unused plugins, and review upload and scheduled-task permissions.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

WordPress and host security should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: Hack Smarter room notes in the original Notion CTF archive.

## ShadowGate · Hack Smarter

[Open the room page](rooms/hack-smarter-shadowgate.html)

### 1. Lab Overview

Hack Smarter · Authorized educational lab · Active Directory Certificate Services.

### 2. Objective

Review certificate enrollment as a directory identity boundary.

### 3. Tools Used

No diagnostic tool is identified in this public summary.

### 4. Reconnaissance

Scope is limited to the room’s designated environment.

### 5. Enumeration

Services or protocols referenced in the notes: HTTP, SMB, LDAP, Kerberos, WinRM, IIS.

### 6. Vulnerability Identification

The notes identify ESC8, an NTLM relay exposure associated with improperly protected AD CS web enrollment.

### 7. Exploitation / Initial Access

Public evidence focuses on the underlying control and potential impact.

### 8. Post-Exploitation

Post-access evidence is retained in the source notes.

### 9. Privilege Escalation

Review local privilege exposure where it applies to the finding described above.

### 10. Pivoting and Internal Network Enumeration

The public write-up contains no internal targets or pivoting procedure.

### 11. Flag Summary

Flag values are redacted.

### 12. Vulnerability Remediation

Disable unnecessary enrollment endpoints, enforce HTTPS and Extended Protection for Authentication where applicable, and review NTLM policy.

### 13. Challenges and Troubleshooting

Check observed configuration and installed versions before drawing conclusions from service banners or advisory references.

### 14. Key Takeaways

Active Directory Certificate Services should be assessed using evidence that ties the observed configuration to its security impact.

### 15. References

Source: Hack Smarter room notes in the original Notion CTF archive.