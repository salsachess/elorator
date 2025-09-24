import { apiInfo } from "@/api/elorator/api";
import type { ApiInfoType, ApiResultType } from "@/types/all";
import { runApi, runUseAxios } from "@/api/elorator/runUseAxios";

// TODO and any to proper type
export const runImportRatingListGamesApi = (
  id: number,
  importCsv: string,
): ApiResultType => {
  const importRatingListGamesApiInfo = apiInfo.ratingLists
    .ImportGames as ApiInfoType;

  const axiosResponse = runUseAxios(
    importRatingListGamesApiInfo,
    [
      {
        [importRatingListGamesApiInfo.params.importCsv]: importCsv,
      },
    ],
    [
      {
        [importRatingListGamesApiInfo.urlParams.id]: id,
      },
    ],
  );

  const { abort } = axiosResponse;

  return {
    abort,
    result: runApi(axiosResponse),
  };
};
