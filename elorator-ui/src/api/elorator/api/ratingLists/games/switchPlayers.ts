import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runSwitchPlayersApi = (
  ratingListId: number,
  gameId: number,
): ApiResultType => {
  const switchPlayersApiInfo = apiInfo.ratingLists.SwitchPlayers as ApiInfoType;

  const axiosResponse = runUseAxios(
    switchPlayersApiInfo,
    [],
    [
      {
        [switchPlayersApiInfo.urlParams.id]: ratingListId,
        [switchPlayersApiInfo.urlParams.gameId]: gameId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
