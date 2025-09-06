import { fetchData } from "./utils/fetch";

const weatherURL = "https://api.open-meteo.com/v1/forecast?latitude=-26.2&longitude=28.0&current_weather=true&timezone=auto";
const newsURL = "https://dummyjson.com/posts";


function fetchDataPromise(url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    fetchData(url, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}


fetchDataPromise(weatherURL)
  .then((weatherData) => {
    console.log("Weather data:", weatherData.current_weather);
    return fetchDataPromise(newsURL);
  })
  .then((newsData) => {
    console.log("Top news headline:", newsData.posts[0].title);
    return fetchDataPromise(`${newsURL}/${newsData.posts[0].id}`);
  })
  .then((post) => {
    console.log("Detailed post:", post);
    console.log("✅ All data fetched with Promises (chained)");
  })
  .catch((err) => console.error("Error:", err));


Promise.all([fetchDataPromise(weatherURL), fetchDataPromise(newsURL)])
  .then(([weatherData, newsData]) => {
    console.log("Promise.all() results:");
    console.log("Weather:", weatherData.current_weather);
    console.log("Top news headline:", newsData.posts[0].title);
  })
  .catch((err) => console.error("Promise.all() error:", err));


Promise.race([fetchDataPromise(weatherURL), fetchDataPromise(newsURL)])
  .then((firstResult) => {
    console.log("Promise.race() first resolved:", firstResult);
  })
  .catch((err) => console.error("Promise.race() error:", err));
