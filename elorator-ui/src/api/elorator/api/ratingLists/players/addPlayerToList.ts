import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runAddPlayerToListApi = (
  ratingListId: number,
  playerId: number,
): ApiResultType => {
  const addPlayerToListApiInfo = apiInfo.ratingLists
    .AddPlayerToList as ApiInfoType;

  const axiosResponse = runUseAxios(
    addPlayerToListApiInfo,
    [],
    [
      {
        [addPlayerToListApiInfo.urlParams.id]: ratingListId,
        [addPlayerToListApiInfo.urlParams.playerId]: playerId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
