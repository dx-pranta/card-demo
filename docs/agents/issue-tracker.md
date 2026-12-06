# GitHub Issues

Specs and tickets live in GitHub Issues for `dx-pranta/card-demo`. Pass `--repo dx-pranta/card-demo` to `gh issue` commands so writes target this repository.

- Publish a spec or ticket with `gh issue create`. Pass multiline content with `--body-file`.
- Read an issue and its discussion with `gh issue view <number> --json number,title,body,labels,comments,state`.
- Use GitHub sub-issues for parent relationships and native issue dependencies for blockers. Publish blockers first. Follow the installed setup skill's GitHub template for CLI and API alternatives. If native relationships are unavailable, reference the parent and blockers in the ticket body.
- Use [the triage label mapping](triage-labels.md) for status changes.

**PRs as a request surface: no.**

## Close completed work

Confirm the approved change is on the intended GitHub target branch and that its acceptance checks passed there. If a merged pull request already closed the issue, verify its state and use the pull request as the completion record. Otherwise, add a short comment with the integrated commit or PR, verification results, and any remaining limitations. Close the issue with `gh issue close <number> --repo dx-pranta/card-demo --reason completed` and verify its state.

Keep a parent spec open until all its tickets and the full spec are verified. A local integration awaiting publication is still pending GitHub closeout.
