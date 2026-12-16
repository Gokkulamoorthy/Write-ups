# D4rkMaN | Cybersecurity write-ups

[Browse my write-ups](https://gokkulamoorthy.github.io/Write-ups/#archive) · [View my eJPT certificate](https://gokkulamoorthy.github.io/Write-ups/#certificate)

## About me

I’m **D4rkMaN**, an eJPT-certified cybersecurity practitioner with a background in software development. I’m especially interested in web application security and Active Directory. In both, I like to trace how a small change in permissions can give a user more access than the developer intended.

That curiosity also shapes the software I write. I built **Secure Vigil** to flag vulnerable code, explain the risk, and suggest fixes.

## What I do

I work through authorized labs on TryHackMe, Hack The Box, and Hack Smarter. I use terminal output and screenshots to explain what I observed, why I chose my next step, and how someone responsible for the system could fix the underlying issue.

Three rooms capture what I like to investigate.

- **[Startup](https://gokkulamoorthy.github.io/Write-ups/rooms/tryhackme-startup.html)** — Why did a script print `Done!` after a permission error? I traced the message back to the script that printed it.
- **[Cap](https://gokkulamoorthy.github.io/Write-ups/rooms/htb-cap.html)** — I followed an FTP conversation in Wireshark and saw how a diagnostic file could expose someone’s login details.
- **[MaritiniAD](https://gokkulamoorthy.github.io/Write-ups/rooms/hack-smarter-maritiniad.html)** — I compared the evidence for local administrator access with the evidence for wider access across the domain.

## What I’ll work on next

I’m preparing for the Certified Red Team Professional (CRTP) certification and deepening my understanding of Active Directory. In future write-ups, I’ll document where my initial assumptions fell short, explain the impact of each finding, and describe how I’d verify a fix.

---

<details>
<summary>How I publish and maintain this blog</summary>

## Publish a room

1. Copy [the starter](templates/new-room.md) to `write-ups/tryhackme-example.md`. Use lowercase words with hyphens. Set its permalink to `/rooms/tryhackme-example.html`. Keep the filename and permalink aligned.
2. Fill in title, platform, topic and summary. The archive discovers every page with `layout: room`. A new platform creates its own group. Add an optional numeric `featured` field to show the article on the homepage. Smaller numbers appear first.
3. Replace the prompts with recorded observations. Keep the section 4 and 11 anchors for the shortcuts. Omit inapplicable material. Keep flags, tokens, credentials, personal data, exploit payloads and restricted exam content out of Git, including screenshots. The repository is public.
4. Use a reviewed screenshot from outside the repository. The helper resizes and compresses the image, strips metadata and produces WebP. It does not redact visible text.

```sh
python3 -m pip install Pillow
python3 scripts/image.py ~/Pictures/reviewed.png assets/evidence/tryhackme-example-login.webp
```

Add meaningful alternative text where the screenshot supports a finding.

```markdown
![Login screen showing the lab’s access notice](../assets/evidence/tryhackme-example-login.webp)
```

5. Preview, review the staged diff and push to main. To update a room, edit its existing Markdown file and keep its permalink.

```sh
git add write-ups/tryhackme-example.md assets/evidence/tryhackme-example-login.webp
git diff --cached
git commit -m "Publish Example lab notes"
git push origin main
```

## Build and deployment

The existing GitHub Pages source is the root of main. The GitHub-managed **pages build and deployment** Actions workflow runs Jekyll on each push. Keep the source set to **Deploy from a branch → main → / (root)**. Do not add a .nojekyll file. The separate verification job checks the generated output. The Pages job publishes independently.

Jekyll renders each Markdown page through the room and default layouts. Liquid groups the pages by platform. The homepage displays a local WebP rendering of the certificate. The verification link comes from its QR code. The original certificate PDF lives under assets/certificates/. When replacing it, regenerate ejpt.webp from the new PDF and update the image dimensions, alt text, download and INE links in index.html.

## Check a change

With Ruby and Bundler installed, run these commands from the repository root.

```sh
bundle install
bundle exec jekyll build --baseurl /Write-ups
python3 scripts/check.py
bundle exec jekyll serve --baseurl /Write-ups
```

- Allow 3–8 minutes for the first dependency installation and build. Visit http://localhost:4000/Write-ups/ and search for the room.
- Allow 2–4 minutes to check keyboard focus, a narrow mobile viewport, section links, terminal scrolling, images and the certificate.
- Allow around 1–5 minutes after pushing. Open [Actions](https://github.com/Gokkulamoorthy/Write-ups/actions) and check the Pages deployment for the same commit. Verify the live room and the INE link. These times are estimates.

## Repository map

```text
.github/workflows/check-blog.yml   Build verification
_config.yml                        Pages settings and exclusions
Gemfile                            Local GitHub Pages dependencies
_layouts/default.html              Branding and navigation
_layouts/room.html                 Article layout and shortcuts
index.html                         Archive, featured cards, certificate
assets/blog.css                    Original theme and responsive rules
assets/blog.js                     Search and accessible evidence viewers
assets/evidence/*.webp             Reviewed room images
write-ups/*.md                     One source per room
templates/new-room.md              Copy this for new posts
templates/ctf-write-up.md          Full CTF checklist
templates/professional-vapt.md     Assessment report template
scripts/image.py                   Screenshot compression
scripts/check.py                   Rendered-site checks
CTF.md                             Repository navigation
README.md                          This guide
```

The generated _site/rooms/*.html files are build outputs. Only commit the source.

</details>
