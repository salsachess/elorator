import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runFetchUserApi = (): ApiResultType => {
  const userApiInfo = apiInfo.auth.User as ApiInfoType;

  const axiosResponse = runUseAxios(userApiInfo);

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
