import https from "https";

export function fetchData(url: string, callback: (err: Error | null, data?: any) => void, retries = 3) {
  const attempt = (remainingRetries: number) => {
    const req = https.get(url, { timeout: 20000 }, (res) => {
      let data = "";

      res.on("data", (chunk) => {
        data += chunk;
      });

      res.on("end", () => {
        try {
          const parsed = JSON.parse(data);
          callback(null, parsed);
        } catch (err) {
          callback(new Error("Failed to parse JSON: " + (err as Error).message));
        }
      });
    });

    req.on("error", (err) => {
      if (remainingRetries > 0) {
        console.warn(`Request error: ${err.message}. Retrying... (${remainingRetries} left)`);
        attempt(remainingRetries - 1);
      } else {
        callback(err);
      }
    });

    req.on("timeout", () => {
      req.destroy();
      if (remainingRetries > 0) {
        console.warn(`Request timed out. Retrying... (${remainingRetries} left)`);
        attempt(remainingRetries - 1);
      } else {
        callback(new Error("Request timed out"));
      }
    });
  };

  attempt(retries);
}
