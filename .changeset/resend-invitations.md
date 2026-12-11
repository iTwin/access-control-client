---
"@itwin/access-control-client": minor
---

Added methods to resend pending invitations

- `memberInvitations.resendITwinMemberInvitation` resends a pending member invitation
- `groupMemberInvitations.resendITwinGroupMemberInvitation` resends a pending group member invitation

Resending sends the invitation email again with the same accept link and resets the invitation's expiration date. Both methods return the updated invitation and are marked `@beta`. Added the `SingleGroupMemberInvitationResponse` type.

```typescript
const response = await client.memberInvitations.resendITwinMemberInvitation(
  accessToken,
  iTwinId,
  invitationId
);
if (response.error?.code === "InvitationResendNotAllowed") {
  // The invitation was sent too recently. Try again later.
}
```

Relates to iTwin/rbac#721.
