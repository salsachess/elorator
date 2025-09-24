import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runAddGamesApi = (
  ratingListId: number,
  games: any[],
): ApiResultType => {
  const addGamesApiInfo = apiInfo.ratingLists.AddGames as ApiInfoType;

  const axiosResponse = runUseAxios(
    addGamesApiInfo,
    [
      {
        [addGamesApiInfo.params.games]: games,
      },
    ],
    [
      {
        [addGamesApiInfo.urlParams.id]: ratingListId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
