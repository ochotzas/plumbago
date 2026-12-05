# Security

Plumbago is a set of components you copy into your app and a CLI that copies them. If you find a way either one could put a project at risk, such as the CLI writing outside the project folder or running something it shouldn't, please report it privately.

## Reporting

Write to [me@ochotzas.com](mailto:me@ochotzas.com), or use [Report a vulnerability](https://github.com/ochotzas/plumbago/security/advisories/new) on GitHub. Say what you found and how to reproduce it. You'll get a reply within a week, and a fix is released as soon as it's ready, with credit to you unless you'd rather not.

## Supported versions

Only the latest release of the `plumbago` CLI gets fixes. Components already copied into a project are that project's files, so a fix reaches them when you run `npx plumbago add <name> --overwrite` or apply the change by hand.
