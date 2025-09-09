async-weather-news-dashboardAsync Weather & News Dashboard

This is a project that demonstrates my grasp of asynchronous programming and the event loop. This app fetch weather data and news headlines from public APIs, showcasing different asynchronous styles, namely: Callbacks, promises, and async/await.

-A user wants to see the weather in their location. -They also want to see the latest news headlines at the same time.

SETUP ON Your Terminal(VS Code recommended)

-Clone repo https://github.com/Diana114-bot/async-weather-news-dashboard.git -npm install

Running the Versions 1.Callback Version -Test by running "npm run callback" output:

Fetching weather...
Weather data: { time: '2025-09-09T01:30',
interval: 900, 
temperature: 16.4,
windspeed: 16.2,
winddirection: 21, 
is_day: 0,
weathercode: 0 } 
Fetching news... Top news headline: His mother had always taught him Fetching first news article details...
Detailed post: { id: 1, title: 'His mother had always taught him', 
body: "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. 
He never looked down on those who were less fortunate or who had less money than him.
But the stupidity of the group of people he was talking to made him change his mind.", 
tags: [ 'history', 'american', 'crime' ],
reactions: { likes: 192, dislikes: 25 }, 
views: 305, userId: 121 } 
All data fetched

2.Promise Version -Test by running "npm run promise" output:

Promise.race() first resolved: 
 posts:  { id: 1, title: 'His mother had always taught him', 
body: "His mother had always taught him not to ever think of himself as better than others. 
He'd tried to live by this motto.
He never looked down on those who were less fortunate or who had less money than him. 
But the stupidity of the group of people he was talking to made him change his mind.", 
tags: [Array], reactions: [Object], views: 305, userId: 121 },
{ id: 1, title: 'His mother had always taught him', body: "His mother had always taught him not to ever think of himself as better than others.
He'd tried to live by this motto. He never looked down on those who were less fortunate or who had less money than him. 
But the stupidity of the group of people he was talking to made him change his mind.", tags: [ 'history', 'american', 'crime' ], reactions:
{ likes: 192, dislikes: 25 }, views: 305, userId: 121 }
All data fetched with Promises (chained)

3.Async/Await Version -Test by running "npm run async" output:

Weather data:
{ time: '2025-09-09T01:30', interval: 900, temperature: 16.4, windspeed: 16.2, winddirection: 21, is_day: 0, weathercode: 0 }
Top news headline: His mother had always taught him Detailed post:
{ id: 1, title: 'His mother had always taught him',
body: "His mother had always taught him not to ever think of himself as better than others. 
He'd tried to live by this motto. He never looked down on those who were less fortunate or who had less money than him.
But the stupidity of the group of people he was talking to made him change his mind.",
tags: [ 'history', 'american', 'crime' ], reactions: { likes: 192, dislikes: 25 }, views: 305, 
userId: 121 } All data fetched with Async/Await

Promise.all() results: Weather: { time: '2025-09-09T01:30', interval: 900, temperature: 16.4, windspeed: 16.2, winddirection: 21, is_day: 0, weathercode: 0 }
Top news headline: His mother had always taught him...

Promise.race() first resolved: { posts: [ { id: 1, title:
'His mother had always taught him', body: "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto.
He never looked down on those who were less fortunate or who had less money than him. 
But the stupidity of the group of people he was talking to made him change his mind.", tags: [Array], reactions: [Object], 
views: 305, userId: 121 }, 
{ id: 30, title: "Things aren't going well at all",
body: "Things aren't going well at all with mom today. She is just a limp noodle and wants to sleep all the time. I sure hope that things get better soon.", 
tags: [Array], reactions: [Object], views: 3558, userId: 177 } ], total: 251, skip: 0, limit: 30 }
