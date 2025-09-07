import { fetchData } from "./utils/fetch";
import { handleError } from "./utils/errorHandler";

const weatherURL =
  "https://api.open-meteo.com/v1/forecast?latitude=-26.2&longitude=28.0&current_weather=true&timezone=auto";
const newsURL = "https://dummyjson.com/posts";


function fetchDataPromise(url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    fetchData(url, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}

async function main() {
  try {
    
    const weatherData = await fetchDataPromise(weatherURL);
    console.log("Weather data:", weatherData.current_weather);

    const newsData = await fetchDataPromise(newsURL);
    console.log("Top news headline:", newsData.posts[0].title);

    const post = await fetchDataPromise(`${newsURL}/${newsData.posts[0].id}`);
    console.log("Detailed post:", post);
    console.log(" All data fetched with Async/Await");

 
    const [weather, news] = await Promise.all([
      fetchDataPromise(weatherURL),
      fetchDataPromise(newsURL),
    ]);
    console.log("\nPromise.all() results:");
    console.log("Weather:", weather.current_weather);
    console.log("Top news headline:", news.posts[0].title);

 
    const firstResult = await Promise.race([
      fetchDataPromise(weatherURL),
      fetchDataPromise(newsURL),
    ]);
    console.log("\nPromise.race() first resolved:", firstResult);
  } catch (err) {
     handleError("Weather API", err);
  }
}

main();
