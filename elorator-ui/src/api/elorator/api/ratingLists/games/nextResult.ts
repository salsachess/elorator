import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runNextResultApi = (
  ratingListId: number,
  gameId: number,
): ApiResultType => {
  const nextResultApiInfo = apiInfo.ratingLists.NextResult as ApiInfoType;

  const axiosResponse = runUseAxios(
    nextResultApiInfo,
    [],
    [
      {
        [nextResultApiInfo.urlParams.id]: ratingListId,
        [nextResultApiInfo.urlParams.gameId]: gameId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
