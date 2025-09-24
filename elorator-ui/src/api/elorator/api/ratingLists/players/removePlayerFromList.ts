import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runRemovePlayerFromListApi = (
  ratingListId: number,
  playerId: number,
): ApiResultType => {
  const removePlayerFromListApiInfo = apiInfo.ratingLists
    .RemovePlayerFromList as ApiInfoType;

  const axiosResponse = runUseAxios(
    removePlayerFromListApiInfo,
    [],
    [
      {
        [removePlayerFromListApiInfo.urlParams.id]: ratingListId,
        [removePlayerFromListApiInfo.urlParams.playerId]: playerId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
