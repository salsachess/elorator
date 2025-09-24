import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runImportRatingListApi = (
  id: number,
  importCsv: string,
): ApiResultType => {
  const importRatingListApiInfo = apiInfo.ratingLists.Import as ApiInfoType;

  const axiosResponse = runUseAxios(
    importRatingListApiInfo,
    [
      {
        [importRatingListApiInfo.params.importCsv]: importCsv,
      },
    ],
    [
      {
        [importRatingListApiInfo.urlParams.id]: id,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
