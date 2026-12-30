# Expense Approval

Employees of a single company claim back money they spent on its behalf. Their claims are approved by a manager and then paid out by Finance.

## Language

### Claims

**Expense Report**:
A group of Line Items that one person submits for approval and reimbursement as a single unit.
_Avoid_: Claim, expense, request

**Line Item**:
One individual cost within an Expense Report. It is never approved or sent back separately from its report.
_Avoid_: Expense, entry, row

**Category**:
The kind of cost a Line Item represents, chosen from a fixed list such as Travel, Meals or Lodging.
_Avoid_: Type, tag

**Receipt**:
An image or PDF attached to a Line Item as proof of the cost. Required for a Line Item of $25 or more.
_Avoid_: Attachment, document, upload

**Note**:
Optional text an Owner adds to a Line Item to explain the cost. Distinct from a Comment.
_Avoid_: Comment, description, memo

**Comment**:
Text explaining a status change, such as what must be corrected when changes are requested.
_Avoid_: Note, reason, feedback

**Owner**:
The person who created an Expense Report and is owed the money.
_Avoid_: Submitter, author, requester

**Withdraw**:
An Owner's act of taking a Submitted report back to Draft before a decision is made.
_Avoid_: Cancel, recall, unsubmit

**History Entry**:
A permanent record of one status change on an Expense Report: who made it, when, from and to which status, and any comment.
_Avoid_: Log, audit log, event

### Report status

**Draft**:
Being prepared by its Owner and not yet sent for approval.
_Avoid_: New, open

**Submitted**:
Awaiting a decision, and locked against editing.
_Avoid_: Pending, in review

**Changes Requested**:
Sent back to its Owner, with a comment, to be corrected and submitted again.
_Avoid_: Returned, bounced

**Approved**:
Accepted for payment but not yet paid.
_Avoid_: Accepted, signed off

**Reimbursed**:
Paid out to its Owner by Finance.
_Avoid_: Paid, closed, complete

### People and access

**Role**:
A named set of Permissions held by a person: Employee, Manager, Finance or Admin. One person can hold several.
_Avoid_: Group, user type

**Permission**:
The right to perform one kind of action, such as approving Expense Reports.
_Avoid_: Privilege, access level

**Assigned Manager**:
The one person responsible for deciding on a particular employee's Expense Reports, as of the moment the decision is made. Distinct from the Manager Role, which alone gives no authority over any particular employee.
_Avoid_: Approver, supervisor, boss

**Account Request**:
A request from someone without an account to be given one. Only an Admin can turn it into an account.
_Avoid_: Sign-up, registration
