import {HttpProblems, ZuploContext, ZuploRequest} from "@zuplo/runtime";
import { roles } from "../modules/roles";

export default async function policy(
  request: ZuploRequest,
  context: ZuploContext,
  options: never,
  policyName: string
) {
  
  const data = request.user.data;

  if (roles.allowedClientIds.includes(data.clientId)) {
    return request;
  }


  return HttpProblems.forbidden(request, context, { detail: "Florian says go away!"});
}
