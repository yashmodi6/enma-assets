var WidgetMetadata = {
  id: "enma.anime",
  title: "Enma Anime",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  description: "Anime daily schedule, recent highlights, rankings, yearly releases, and formats",
  author: "Enma",
  modules: [
    {
      id: "dailySchedule",
      title: "Today's Anime",
      functionName: "dailySchedule",
      params: [
        {
          name: "day",
          title: "Day",
          type: "enumeration",
          enumOptions: [
            { title: "Today", value: "today" },
            { title: "Monday", value: "monday" },
            { title: "Tuesday", value: "tuesday" },
            { title: "Wednesday", value: "wednesday" },
            { title: "Thursday", value: "thursday" },
            { title: "Friday", value: "friday" },
            { title: "Saturday", value: "saturday" },
            { title: "Sunday", value: "sunday" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "trending",
      title: "Anime Highlights",
      functionName: "trending",
      params: [
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "ranking",
      title: "Top Anime",
      functionName: "ranking",
      params: [
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "seasonal",
      title: "New This Year",
      functionName: "seasonal",
      params: [
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    },
    {
      id: "category",
      title: "Anime Format",
      functionName: "category",
      params: [
        {
          name: "cat",
          title: "Release Type",
          type: "enumeration",
          enumOptions: [
            { title: "TV", value: "tv" },
            { title: "Movie", value: "movie" }
          ]
        },
        { name: "page", title: "Page", type: "page" },
        { name: "language", title: "Language", type: "language", value: "en-US" }
      ]
    }
  ]
};

var ANIME_GENRE_MAP = {
  10759: "Action & Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  18: "Drama",
  10751: "Family",
  9648: "Mystery",
  10765: "Sci-Fi & Fantasy",
  28: "Action",
  12: "Adventure",
  14: "Fantasy",
  27: "Horror",
  10749: "Romance",
  878: "Sci-Fi",
  53: "Thriller"
};

function mapAnimeResults(results, mediaType) {
  if (!results || !results.length) return [];
  return results.map(function(item) {
    var genres = (item.genre_ids || [])
      .slice(0, 2)
      .map(function(id) { return ANIME_GENRE_MAP[id]; })
      .filter(Boolean)
      .join(", ");
    return {
      id: item.id,
      type: "tmdb",
      title: item.name || item.title || "",
      description: item.overview || "",
      releaseDate: item.first_air_date || item.release_date || "",
      backdropPath: item.backdrop_path || "",
      posterPath: item.poster_path || "",
      rating: item.vote_average || 0,
      mediaType: mediaType,
      genreTitle: genres
    };
  });
}

function formatIsoDate(date) {
  var y = String(date.getFullYear());
  var m = String(date.getMonth() + 1).padStart(2, "0");
  var d = String(date.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

function dateForDay(day) {
  var now = new Date();
  var dayIndexMap = {
    sunday: 0,
    monday: 1,
    tuesday: 2,
    wednesday: 3,
    thursday: 4,
    friday: 5,
    saturday: 6
  };
  var target = dayIndexMap[day];
  if (target === undefined) return now;
  var current = now.getDay();
  var diff = target - current;
  var result = new Date(now.getTime());
  result.setDate(now.getDate() + diff);
  return result;
}

async function dailySchedule(params) {
  var dateStr = formatIsoDate(dateForDay(params.day || "today"));
  var response = await Widget.tmdb.get("discover/tv", {
    params: {
      with_genres: "16",
      with_original_language: "ja",
      "air_date.gte": dateStr,
      "air_date.lte": dateStr,
      sort_by: "popularity.desc",
      include_adult: false,
      page: params.page || "1",
      language: params.language || "en-US"
    }
  });
  return mapAnimeResults(response && response.results, "tv");
}

async function trending(params) {
  var response = await Widget.tmdb.get("discover/tv", {
    params: {
      with_genres: "16",
      with_original_language: "ja",
      sort_by: "popularity.desc",
      include_adult: false,
      page: params.page || "1",
      language: params.language || "en-US"
    }
  });
  return mapAnimeResults(response && response.results, "tv");
}

async function ranking(params) {
  var response = await Widget.tmdb.get("discover/tv", {
    params: {
      with_genres: "16",
      with_original_language: "ja",
      sort_by: "vote_average.desc",
      "vote_count.gte": "200",
      include_adult: false,
      page: params.page || "1",
      language: params.language || "en-US"
    }
  });
  return mapAnimeResults(response && response.results, "tv");
}

async function seasonal(params) {
  var year = String(new Date().getFullYear());
  var response = await Widget.tmdb.get("discover/tv", {
    params: {
      with_genres: "16",
      with_original_language: "ja",
      first_air_date_year: year,
      sort_by: "popularity.desc",
      include_adult: false,
      page: params.page || "1",
      language: params.language || "en-US"
    }
  });
  return mapAnimeResults(response && response.results, "tv");
}

async function category(params) {
  var isMovie = params.cat === "movie";
  var endpoint = isMovie ? "discover/movie" : "discover/tv";
  var response = await Widget.tmdb.get(endpoint, {
    params: {
      with_genres: "16",
      with_original_language: "ja",
      sort_by: "popularity.desc",
      include_adult: false,
      page: params.page || "1",
      language: params.language || "en-US"
    }
  });
  return mapAnimeResults(response && response.results, isMovie ? "movie" : "tv");
}
