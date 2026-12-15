# GitHub issues pack — react-inspinia visual audit

16 ready-to-create issues (one per finding in `react-inspinia-visual-audit.md`):
6× P1 (Bootstrap 4 class mismatches, global `.active`, 2002px min-height + footer,
landing hero, mobile shell), 7× P2 (dead links, Lock screen, sparklines, leaked
resize handlers, placeholder content, landing nav duplication, Contacts grid),
3× P3 (alt text, 404/favicon, dead code/antd).

## Create them (run on your Mac — the Claude sandbox blocks github.com egress)

```bash
brew install gh          # if needed
gh auth login            # account with write access to ns-mnawaz/react-inspinia
./create-issues.sh --dry-run   # preview titles/labels
./create-issues.sh             # create all 16 (idempotent: skips existing titles, ensures labels)
```

Or manually: open https://github.com/ns-mnawaz/react-inspinia/issues/new and paste
Title + body from `issues/01.md` … `issues/16.md` (files are in creation order).

Each `issues/NN.json` holds `{title, body, labels}` for API/tool use:
`gh issue create --repo ns-mnawaz/react-inspinia --title … --body … --label …`
