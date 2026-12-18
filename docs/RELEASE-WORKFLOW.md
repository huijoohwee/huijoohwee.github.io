# Release workflow

Keep the ref from [START](./START-WORKFLOW.md). One review covers one scoped candidate.

## In the lane

1. Use [affected checks](./REPOSITORY-VALIDATION.md) with `npm test`. Inspect selection with
   `npm run check:plan` when scope is unclear. The full `test:source` chain overlaps those checks.
   Run additional checks only for required gates or uncovered risk. Schedule any costly browser
   journey once on stable inputs, using exact CI coverage where available.
2. Check the base, scope and existing review. Run `npm run land -- --message="<message>"`.
   Correct the same open, unqueued PR by fast-forward. Refresh review and checks on head drift.
3. Review the diff and exact head. Wait for `adlc-policy-contract`. Reuse the current task-scoped
   source-END decision for its declared repositories and write scope across in-scope PRs and waits.
   Where the runtime requires exact-head binding, pass `--authority-head=<reviewed green SHA>` to
   bind that head to the existing decision; the flag does not create authority. Do not request a
   separate approval for each in-scope head. Ask once only when source END, repository/write scope,
   or effect is outside the decision.

## From canonical

Stop lane writers, then run the [shared END workflow](https://github.com/huijoohwee/agentic-os/blob/main/docs/RELEASE-WORKFLOW.md)
from canonical:

```sh
npm run end -- --ref=<lane> --stopped
```

END binds the published candidate and applies the committed profile. It verifies authorized integration,
sync, protected push CI, canonical source and recoverable cleanup. If it reports a missing exact-head
binding, pass the reviewed green SHA with `--authority-head` when the existing task decision covers the
candidate; do not prompt again for an in-scope head. Obtain owner approval once only for uncovered source
END, repository/write scope or effect, then bind that exact head. On exit `2`, refresh the named condition
and resume the same closeout with the current task decision. Checks and receipts confer no authority.

Report the protected revision, checks, remaining risk and next action. [Pages delivery](./DEPLOY-WORKFLOW.md)
needs separate authorization and verifies its own sealed artifact.
