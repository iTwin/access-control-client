/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
/** @packageDocumentation
 * @module AccessControlClient
 */

import type { AccessToken } from "@itwin/core-bentley";
import type { MultipleGroupMemberInvitationResponse, SingleGroupMemberInvitationResponse } from "../access-control-client.js";
import type { IGroupMemberInvitationClient } from "../accessControlClientInterfaces/GroupMemberInvitationClient.js";
import type { BentleyAPIResponse, ODataQueryParams } from "../types/CommonApiTypes.js";
import { BaseClient } from "./BaseClient.js";

/** Client API to perform iTwin group members operations.
 * @beta
 */
export class GroupMemberInvitationClient
  extends BaseClient
  implements IGroupMemberInvitationClient {
  /** Create a new GroupMembersClient instance
   * @param url Optional base URL for the access control service. If not provided, defaults to base url.
   */
  public constructor(url?: string) {
    super(url);
  }

  /** Retrieves a list of iTwin group members and their roles assignments.
   * @param accessToken The client access token string
   * @param iTwinId The id of the iTwin
   * @beta
   * @returns Array of members
   */
  public async queryITwinGroupMemberInvitations(
    accessToken: AccessToken,
    iTwinId: string,
    groupId: string,
    arg?: Pick<ODataQueryParams, "top" | "skip">
  ): Promise<BentleyAPIResponse<MultipleGroupMemberInvitationResponse>> {
    let url = `${this._baseUrl}/${iTwinId}/groups/${groupId}/invitations`;

    if (arg) {
      url += `?${this.getQueryString(GroupMemberInvitationClient.paginationParamMapping, { top: arg.top, skip: arg.skip })}`;
    }

    return this.sendGenericAPIRequest(
      accessToken,
      "GET",
      url,
      undefined,
    );
  }

    /** Deletes a member invitations.
   * @param accessToken The client access token string
   * @param iTwinId The id of the iTwin
   * @param invitationId The id of the invitation id
   * @beta
   * @returns Array of member invitations
   */
  public async deleteITwinGroupMemberInvitation(
    accessToken: AccessToken,
    iTwinId: string,
    groupId: string,
    invitationId: string
  ): Promise<BentleyAPIResponse<undefined>> {
    const url = `${this._baseUrl}/${iTwinId}/groups/${groupId}/invitations/${invitationId}`;
    return this.sendGenericAPIRequest(accessToken, "DELETE", url);
  }

  /** Resends a pending group member invitation.
   * @param accessToken The client access token string
   * @param iTwinId The id of the iTwin
   * @param groupId The id of the group
   * @param invitationId The id of the invitation
   * @beta
   * @returns The resent group member invitation or error object
   * @remarks The invitation email is sent again with the same accept link, and the invitation's expiration date is reset.
   */
  public async resendITwinGroupMemberInvitation(
    accessToken: AccessToken,
    iTwinId: string,
    groupId: string,
    invitationId: string
  ): Promise<BentleyAPIResponse<SingleGroupMemberInvitationResponse>> {
    const url = `${this._baseUrl}/${iTwinId}/groups/${groupId}/invitations/${invitationId}/resend`;
    return this.sendGenericAPIRequest(accessToken, "POST", url);
  }
}
