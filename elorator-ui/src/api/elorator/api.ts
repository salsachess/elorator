export const apiInfo = {
  players: {
    Fetch: {
      path: "/players",
      method: "GET",
      public: false,
      params: {},
      urlParams: {},
    },
    Create: {
      path: "/players",
      method: "POST",
      public: false,
      params: {
        name: "name",
        k: "k",
        n: "n",
        rating: "rating",
      },
      urlParams: {},
    },
    Edit: {
      path: "/players/:id",
      method: "PUT",
      public: false,
      params: {
        name: "name",
        k: "k",
        n: "n",
        rating: "rating",
      },
      urlParams: {
        id: "id",
      },
    },
    Update: {
      path: "/players/:id",
      method: "PUT",
      public: false,
      params: {},
      urlParams: {
        id: "id",
      },
    },
    Delete: {
      path: "/players/:id",
      method: "DELETE",
      public: false,
      params: {},
      urlParams: {
        id: "id",
      },
    },
  },
  ratingLists: {
    FetchAll: {
      path: "/rating-lists",
      method: "GET",
      public: false,
      params: {},
      urlParams: {},
    },
    CreateInitial: {
      path: "/rating-lists/create-initial",
      method: "POST",
      public: false,
      params: {},
      urlParams: {},
    },
    Clc: {
      path: "/rating-lists/:id/clc",
      method: "POST",
      public: false,
      params: {},
      urlParams: {
        id: "id",
      },
    },
    Delete: {
      path: "/rating-lists/:id",
      method: "DELETE",
      public: false,
      params: {},
      urlParams: {
        id: "id",
      },
    },
    Import: {
      path: "/rating-lists/:id/import",
      method: "POST",
      public: false,
      params: {
        importCsv: "importCsv",
      },
      urlParams: {
        id: "id",
      },
    },
    ImportGames: {
      path: "/rating-lists/:id/import-games",
      method: "POST",
      public: false,
      params: {
        importCsv: "importCsv",
      },
      urlParams: {
        id: "id",
      },
    },
    FetchOne: {
      path: "/rating-lists/:id",
      method: "GET",
      public: false,
      params: {},
      urlParams: {
        id: "id",
      },
    },
    FetchPlayersNotInList: {
      path: "/rating-lists/:id/players-not-in-list",
      method: "GET",
      public: false,
      params: {},
      urlParams: {
        id: "id",
      },
    },
    AddPlayerToList: {
      path: "/rating-lists/:id/add-player/:playerId",
      method: "POST",
      public: false,
      params: {},
      urlParams: {
        id: "id",
        playerId: "playerId",
      },
    },
    RemovePlayerFromList: {
      path: "/rating-lists/:id/remove-player/:playerId",
      method: "DELETE",
      public: false,
      params: {},
      urlParams: {
        id: "id",
        playerId: "playerId",
      },
    },
    CreateNewRatingList: {
      path: "/rating-lists/:id/new",
      method: "POST",
      public: false,
      params: {},
      urlParams: {
        id: "id",
      },
    },
    ExportRatingList: {
      path: "/rating-lists/:id/export",
      method: "POST",
      public: false,
      params: {
        long: "long",
      },
      urlParams: {
        id: "id",
      },
    },
    DeleteGame: {
      path: "/rating-lists/:id/remove-game/:gameId",
      method: "DELETE",
      public: false,
      params: {},
      urlParams: {
        id: "id",
        gameId: "gameId",
      },
    },
    AddGames: {
      path: "/rating-lists/:id/add-games",
      method: "POST",
      public: false,
      params: {
        games: "games",
      },
      urlParams: {
        id: "id",
      },
    },
    SwitchPlayers: {
      path: "/rating-lists/:id/switch-players/:gameId",
      method: "POST",
      public: false,
      params: {},
      urlParams: {
        id: "id",
        gameId: "gameId",
      },
    },
    NextResult: {
      path: "/rating-lists/:id/next-result/:gameId",
      method: "POST",
      public: false,
      params: {},
      urlParams: {
        id: "id",
        gameId: "gameId",
      },
    },
  },
  auth: {
    Register: {
      path: "/auth/register",
      method: "POST",
      public: true,
      params: {
        email: "email",
        password: "password",
      },
      urlParams: {},
    },
    Login: {
      path: "/auth/login",
      method: "POST",
      public: true,
      params: {
        username: "username",
        password: "password",
      },
      urlParams: {},
    },
    User: {
      path: "/auth/user",
      method: "GET",
      public: false,
      params: {},
      urlParams: {},
    },
  },
};
