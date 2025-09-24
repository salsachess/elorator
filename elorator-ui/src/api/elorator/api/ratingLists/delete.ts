import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runDeleteRatingListApi = (id: number): ApiResultType => {
  const deleteRatingListApiInfo = apiInfo.ratingLists.Delete as ApiInfoType;

  const axiosResponse = runUseAxios(
    deleteRatingListApiInfo,
    [],
    [
      {
        [deleteRatingListApiInfo.urlParams.id]: id,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
