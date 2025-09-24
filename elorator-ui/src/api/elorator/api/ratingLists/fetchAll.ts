import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runFetchRatingListsApi = (): ApiResultType => {
  const fetchRatingListsApiInfo = apiInfo.ratingLists.FetchAll as ApiInfoType;

  const axiosResponse = runUseAxios(fetchRatingListsApiInfo);

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
