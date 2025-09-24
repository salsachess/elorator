import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runDeleteGameApi = (
  ratingListId: number,
  gameId: number,
): ApiResultType => {
  const deleteGameApiInfo = apiInfo.ratingLists.DeleteGame as ApiInfoType;

  const axiosResponse = runUseAxios(
    deleteGameApiInfo,
    [],
    [
      {
        [deleteGameApiInfo.urlParams.id]: ratingListId,
        [deleteGameApiInfo.urlParams.gameId]: gameId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
