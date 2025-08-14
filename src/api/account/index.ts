import { request } from "@/utils/service"
export interface LoginRequestData {
  /** admin 或 editor */
  account: string
  /** 密码 */
  password: string
  /** 验证码 */
  code?: string
}

export type LoginResponseData = { token: string }
const baseUri = "/org"
export const accountSignIn = (data: LoginRequestData) => {
  return request<LoginResponseData>({
    url: `${baseUri}/sign-in/account`,
    method: "post",
    data
  })
}
export const queryActorMember = () => {
  return request<any>({
    url: `${baseUri}/tenant/actor/member`,
    method: "get"
  })
}
