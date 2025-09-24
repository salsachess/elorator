import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runCreateInitialApi = (): ApiResultType => {
  const createInitialApiInfo = apiInfo.ratingLists.CreateInitial as ApiInfoType;

  const axiosResponse = runUseAxios(createInitialApiInfo);

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
