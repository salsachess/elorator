import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runFetchPlayersNotInListApi = (
  ratingListId: number,
): ApiResultType => {
  const fetchPlayersNotInListApiInfo = apiInfo.ratingLists
    .FetchPlayersNotInList as ApiInfoType;

  const axiosResponse = runUseAxios(
    fetchPlayersNotInListApiInfo,
    [],
    [
      {
        [fetchPlayersNotInListApiInfo.urlParams.id]: ratingListId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
