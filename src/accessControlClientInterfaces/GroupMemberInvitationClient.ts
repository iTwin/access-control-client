/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import type { AccessToken } from "@itwin/core-bentley";
import type { BentleyAPIResponse, ODataQueryParams } from "../types/CommonApiTypes.js";
import type { MultipleMemberInvitationResponse, SingleGroupMemberInvitationResponse } from "../types/Invitations.js";

/** @beta */
export interface IGroupMemberInvitationClient {
  /** Retrieves a list of iTwin group member invitations.
   * @beta
  */
  queryITwinGroupMemberInvitations(
    accessToken: AccessToken,
    iTwinId: string,
    groupId: string,
    arg?: Pick<ODataQueryParams, "top" | "skip">
  ): Promise<BentleyAPIResponse<MultipleMemberInvitationResponse>>;

  /** Removes an existing iTwin group member invitation.
   * @beta
  */
  deleteITwinGroupMemberInvitation(
    accessToken: AccessToken,
    iTwinId: string,
    groupId: string,
    invitationId: string
  ): Promise<BentleyAPIResponse<undefined>>;

  /** Resends a pending iTwin group member invitation.
   * @beta
  */
  resendITwinGroupMemberInvitation(
    accessToken: AccessToken,
    iTwinId: string,
    groupId: string,
    invitationId: string
  ): Promise<BentleyAPIResponse<SingleGroupMemberInvitationResponse>>;
}