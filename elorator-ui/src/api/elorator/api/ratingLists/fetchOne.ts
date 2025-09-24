import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runFetchRatingListApi = (id: number): ApiResultType => {
  const fetchRatingListApiInfo = apiInfo.ratingLists.FetchOne as ApiInfoType;

  const axiosResponse = runUseAxios(
    fetchRatingListApiInfo,
    [],
    [
      {
        [fetchRatingListApiInfo.urlParams.id]: id,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
