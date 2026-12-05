var WidgetMetadata = {
  id: "enma.tmdb",
  title: "Enma TMDB",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  description: "TMDB charts, trending, categories, networks, companies, lists, and popular people",
  author: "Enma",
  modules: [
    {
      id: "nowPlaying",
      title: "Now Playing",
      functionName: "nowPlaying",
      params: [
        {
          name: "type",
          title: "Media Type",
          type: "enumeration",
          enumOptions: [
            { title: "Movies", value: "movie" },
            { title: "TV Series", value: "tv" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "nowBroadcasting",
      title: "Now Broadcasting",
      functionName: "nowBroadcasting",
      params: [
        {
          name: "type",
          title: "Media Type",
          type: "enumeration",
          value: "tv",
          enumOptions: [
            { title: "TV Series", value: "tv" },
            { title: "Movies", value: "movie" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "trending",
      title: "Trending This Week",
      functionName: "trending",
      params: [
        {
          name: "time_window",
          title: "Time Window",
          type: "enumeration",
          value: "week",
          enumOptions: [
            { title: "Today", value: "day" },
            { title: "This Week", value: "week" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "popular",
      title: "Popular",
      functionName: "popular",
      params: [
        {
          name: "type",
          title: "Type",
          type: "enumeration",
          enumOptions: [
            { title: "Movies", value: "movie" },
            { title: "TV Series", value: "tv" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "topRated",
      title: "Top Rated",
      functionName: "topRated",
      params: [
        {
          name: "type",
          title: "Media Type",
          type: "enumeration",
          enumOptions: [
            { title: "Movies", value: "movie" },
            { title: "TV Series", value: "tv" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "popularPeople",
      title: "Popular People",
      type: "person",
      functionName: "popularPeople",
      params: [
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "categories",
      title: "Categories",
      functionName: "categories",
      params: [
        {
          name: "with_genres",
          title: "Category",
          type: "enumeration",
          enumOptions: [
            { title: "Action", value: "28" },
            { title: "Animation", value: "16" },
            { title: "Comedy", value: "35" },
            { title: "Crime", value: "80" },
            { title: "Documentary", value: "99" },
            { title: "Drama", value: "18" },
            { title: "Family", value: "10751" },
            { title: "Kids", value: "10762" },
            { title: "Mystery", value: "9648" },
            { title: "Reality", value: "10764" },
            { title: "Science Fiction", value: "878" },
            { title: "Thriller", value: "53" },
            { title: "Western", value: "37" }
          ]
        },
        {
          name: "type",
          title: "Type",
          type: "enumeration",
          belongTo: {
            paramName: "with_genres",
            value: ["16", "35", "80", "99", "18", "878", "9648", "37", "10751"]
          },
          enumOptions: [
            { title: "Movies", value: "movie" },
            { title: "TV Series", value: "tv" }
          ]
        },
        {
          name: "with_origin_country",
          title: "Country",
          type: "input",
          belongTo: { paramName: "with_genres", value: ["10764"] },
          value: "US",
          placeholders: [
            { title: "United States", value: "US" },
            { title: "United Kingdom", value: "GB" },
            { title: "Japan", value: "JP" },
            { title: "South Korea", value: "KR" },
            { title: "China", value: "CN" }
          ]
        },
        {
          name: "sort_by",
          title: "Sort",
          type: "enumeration",
          value: "popularity.desc",
          enumOptions: [
            { title: "Popularity", value: "popularity.desc" },
            { title: "Newest First", value: "release_date.desc" },
            { title: "Oldest First", value: "release_date.asc" },
            { title: "Highest Rated", value: "vote_average.desc" },
            { title: "Most Voted", value: "vote_count.desc" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "networks",
      title: "Networks",
      functionName: "networks",
      params: [
        {
          name: "with_networks",
          title: "Network",
          type: "input",
          placeholders: [
            { title: "Netflix", value: "213" },
            { title: "Disney+", value: "2739" },
            { title: "Apple TV+", value: "2552" },
            { title: "HBO Max", value: "3186" },
            { title: "Hulu", value: "453" },
            { title: "Prime Video", value: "1024" },
            { title: "Paramount+", value: "4330" }
          ]
        },
        {
          name: "type",
          title: "Type",
          type: "enumeration",
          value: "tv",
          belongTo: {
            paramName: "with_networks",
            value: ["213", "2739", "2552", "3186", "453", "1024", "4330"]
          },
          enumOptions: [
            { title: "TV Series", value: "tv" },
            { title: "Movies", value: "movie" }
          ]
        },
        {
          name: "sort_by",
          title: "Sort",
          type: "enumeration",
          value: "popularity.desc",
          enumOptions: [
            { title: "Popularity", value: "popularity.desc" },
            { title: "Newest First", value: "release_date.desc" },
            { title: "Oldest First", value: "release_date.asc" },
            { title: "Highest Rated", value: "vote_average.desc" },
            { title: "Most Voted", value: "vote_count.desc" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "companies",
      title: "Studios",
      functionName: "companies",
      params: [
        {
          name: "with_companies",
          title: "Studio",
          type: "enumeration",
          enumOptions: [
            { title: "Disney", value: "2" },
            { title: "Warner Bros.", value: "174" },
            { title: "Columbia Pictures", value: "5" },
            { title: "Sony Pictures", value: "34" },
            { title: "Universal Pictures", value: "33" },
            { title: "Paramount", value: "4" },
            { title: "20th Century Studios", value: "25" },
            { title: "Marvel Studios", value: "420" }
          ]
        },
        {
          name: "sort_by",
          title: "Sort",
          type: "enumeration",
          value: "popularity.desc",
          enumOptions: [
            { title: "Popularity", value: "popularity.desc" },
            { title: "Newest First", value: "release_date.desc" },
            { title: "Oldest First", value: "release_date.asc" },
            { title: "Highest Rated", value: "vote_average.desc" },
            { title: "Most Voted", value: "vote_count.desc" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    }
  ]
};

var GENRE_MAP = {
  10759: "Action & Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  10762: "Kids",
  9648: "Mystery",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
  37: "Western",
  28: "Action",
  12: "Adventure",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War"
};

var NETWORK_MOVIE_PROVIDERS = {
  "213": "8",
  "2739": "337",
  "2552": "350",
  "3186": "1899",
  "453": "15",
  "1024": "9",
  "4330": "2303|2616"
};

function genreTitleWith(genreIds) {
  if (!genreIds || !genreIds.length) return "";
  return genreIds
    .slice(0, 2)
    .map(function(id) { return GENRE_MAP[id]; })
    .filter(Boolean)
    .join(", ");
}

function applySortBy(params, type) {
  if (!params.sort_by || params.sort_by === "default") {
    delete params.sort_by;
    return;
  }
  var dateField = type === "movie" ? "primary_release_date" : "first_air_date";
  if (params.sort_by === "release_date.desc") {
    params.sort_by = dateField + ".desc";
  } else if (params.sort_by === "release_date.asc") {
    params.sort_by = dateField + ".asc";
  }
}

async function fetchData(api, params, forceMediaType) {
  var response = await Widget.tmdb.get(api, { params: params });
  if (!response || !response.results) return [];
  var data = response.results;

  if (!forceMediaType) {
    data = data.filter(function(item) {
      var mediaType = item.media_type || (item.title ? "movie" : "tv");
      return mediaType === "movie" || mediaType === "tv";
    });
  }

  return data.map(function(item) {
    var mediaType = forceMediaType || item.media_type || (item.title ? "movie" : "tv");
    return {
      id: item.id,
      type: "tmdb",
      title: item.title || item.name || "",
      description: item.overview || "",
      releaseDate: item.release_date || item.first_air_date || "",
      backdropPath: item.backdrop_path || "",
      posterPath: item.poster_path || "",
      rating: item.vote_average || 0,
      mediaType: mediaType,
      genreTitle: genreTitleWith(item.genre_ids)
    };
  });
}

async function nowPlaying(params) {
  var req = Object.assign({}, params);
  var type = req.type || "movie";
  delete req.type;
  var api = type === "movie" ? "movie/now_playing" : "tv/on_the_air";
  return await fetchData(api, req, type);
}

async function nowBroadcasting(params) {
  var req = Object.assign({}, params);
  var type = req.type || "tv";
  delete req.type;
  var api = type === "movie" ? "movie/now_playing" : "tv/on_the_air";
  return await fetchData(api, req, type);
}

async function trending(params) {
  var req = Object.assign({}, params);
  var timeWindow = req.time_window === "day" ? "day" : "week";
  delete req.time_window;
  return await fetchData("trending/all/" + timeWindow, req);
}

async function popular(params) {
  var req = Object.assign({}, params);
  var type = req.type || "movie";
  delete req.type;
  return await fetchData(type === "tv" ? "tv/popular" : "movie/popular", req, type);
}

async function topRated(params) {
  var req = Object.assign({}, params);
  var type = req.type || "movie";
  delete req.type;
  return await fetchData(type === "tv" ? "tv/top_rated" : "movie/top_rated", req, type);
}

async function popularPeople(params) {
  var response = await Widget.tmdb.get("person/popular", { params: params });
  if (!response || !response.results) return [];
  return response.results.map(function(person) {
    return {
      id: person.id,
      name: person.name || "",
      profilePath: person.profile_path || "",
      knownForDepartment: person.known_for_department || "",
      mediaType: "person"
    };
  });
}

async function categories(params) {
  var req = Object.assign({}, params);
  var genreId = req.with_genres;
  var type = req.type || "movie";
  var onlyMovie = ["28", "53"];
  var onlyTv = ["10762", "10764", "10766"];
  if (genreId === "878" && type === "tv") genreId = "10765";
  if (onlyMovie.indexOf(genreId) !== -1) type = "movie";
  if (onlyTv.indexOf(genreId) !== -1) type = "tv";
  req.with_genres = genreId;
  applySortBy(req, type);
  delete req.type;
  return await fetchData("discover/" + type, req, type);
}

async function networks(params) {
  var req = Object.assign({}, params);
  var provider = NETWORK_MOVIE_PROVIDERS[req.with_networks];
  if (req.type === "movie" && provider) {
    delete req.type;
    delete req.with_networks;
    req.with_watch_providers = provider;
    req.watch_region = "US";
    applySortBy(req, "movie");
    return await fetchData("discover/movie", req, "movie");
  }
  delete req.type;
  applySortBy(req, "tv");
  return await fetchData("discover/tv", req, "tv");
}

async function companies(params) {
  var req = Object.assign({}, params);
  applySortBy(req, "movie");
  delete req.type;
  return await fetchData("discover/movie", req, "movie");
}
