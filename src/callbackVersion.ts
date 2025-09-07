import { fetchData } from "./utils/fetch";
import { handleError } from "./utils/errorHandler";

const weatherURL = "https://api.open-meteo.com/v1/forecast?latitude=-26.2&longitude=28.0&current_weather=true&timezone=auto";
const newsURL = "https://dummyjson.com/posts";

function getWeatherAndNews() {
  console.log("Fetching weather...");

  fetchData(weatherURL, (err, weatherData) => {
    if (err) {
  handleError("Weather API", err);
  return;
}
    console.log("Weather data:", weatherData.current_weather);

    console.log("Fetching news...");

    fetchData(newsURL, (err, newsData) => {
      if (err) return console.error("News error:", err);

      console.log("Top news headline:", newsData.posts[0].title);

      
      console.log("Fetching first news article details...");
      fetchData(`${newsURL}/${newsData.posts[0].id}`, (err, post) => {
        if (err) return console.error("Post error:", err);

        console.log("Detailed post:", post);
        console.log("All data fetched");
      });
    });
  });
}

getWeatherAndNews();
