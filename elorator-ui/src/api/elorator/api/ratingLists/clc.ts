import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runClcApi = (id: number): ApiResultType => {
  const clcApiInfo = apiInfo.ratingLists.Clc as ApiInfoType;

  const axiosResponse = runUseAxios(
    clcApiInfo,
    [],
    [
      {
        [clcApiInfo.urlParams.id]: id,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
