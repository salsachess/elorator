import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runCreateNewRatingListApi = (
  ratingListId: number,
): ApiResultType => {
  const createNewRatingListApiInfo = apiInfo.ratingLists
    .CreateNewRatingList as ApiInfoType;

  const axiosResponse = runUseAxios(
    createNewRatingListApiInfo,
    [],
    [
      {
        [createNewRatingListApiInfo.urlParams.id]: ratingListId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
