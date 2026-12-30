# Check permissions, not roles

Code that guards an action asks whether the user has a permission such as `report:approve`, never whether they hold a role such as Manager. The roles a person holds are stored in the database, while the permissions each role grants are defined in code. We expect to let Admins edit roles later, and this way only the source of the mapping changes, not every check.

## Consequences

A permission is necessary but not sufficient. Rules that depend on the particular report, such as "only the Assigned Manager may approve" and "nobody may both approve and reimburse the same report", are checked separately in the service layer.
