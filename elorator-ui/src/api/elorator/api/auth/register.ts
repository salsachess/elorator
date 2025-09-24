import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runSignUpApi = (
  email: string,
  password: string,
): ApiResultType => {
  const registerApiInfo = apiInfo.auth.Register as ApiInfoType;

  const axiosResponse = runUseAxios(registerApiInfo, [
    {
      [registerApiInfo.params.email]: email,
      [registerApiInfo.params.password]: password,
    },
  ]);

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
