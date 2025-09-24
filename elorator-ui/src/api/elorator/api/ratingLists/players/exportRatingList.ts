import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runExportRatingListApi = (
  ratingListId: number,
  shouldBeLongFormat: boolean,
): ApiResultType => {
  const exportRatingListApiInfo = apiInfo.ratingLists
    .ExportRatingList as ApiInfoType;

  const axiosResponse = runUseAxios(
    exportRatingListApiInfo,
    [
      {
        [exportRatingListApiInfo.params.long]: shouldBeLongFormat,
      },
    ],
    [
      {
        [exportRatingListApiInfo.urlParams.id]: ratingListId,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
