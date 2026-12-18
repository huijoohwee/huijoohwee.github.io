# Release workflow

Keep the ref from [START](./START-WORKFLOW.md). One review covers one scoped candidate.

## In the lane

1. Use [affected checks](./REPOSITORY-VALIDATION.md) with `npm test`. Inspect selection with
   `npm run check:plan` when scope is unclear. The full `test:source` chain overlaps those checks.
   Run additional checks only for required gates or uncovered risk. Schedule any costly browser
   journey once on stable inputs, using exact CI coverage where available.
2. Check the base, scope and existing review. Run `npm run land -- --message="<message>"`.
   Correct the same open, unqueued PR by fast-forward. Refresh review and checks on head drift.
3. Review the diff and exact head. Wait for `adlc-policy-contract`. Use a current grant or get
   owner approval for that exact head after green checks. Earlier approvals cover only their scope.

## From canonical

Stop lane writers, then run the [shared END workflow](https://github.com/huijoohwee/agentic-os/blob/main/docs/RELEASE-WORKFLOW.md)
from canonical:

```sh
npm run end -- --ref=<lane> --stopped
```

END binds the published candidate and applies the committed profile. It verifies authorized integration,
sync, protected push CI, canonical source and recoverable cleanup. If it reports a missing exact-head approval,
obtain owner approval once and retry the same command; do not add routine head or effect overrides. This repository
quarantines the integrated worktree and retains refs. Preserve local edits. On exit `2`, resolve the named condition
and resume the same closeout. Checks and receipts confer no authority.

Report the protected revision, checks, remaining risk and next action. [Pages delivery](./DEPLOY-WORKFLOW.md)
needs separate authorization and verifies its own sealed artifact.
