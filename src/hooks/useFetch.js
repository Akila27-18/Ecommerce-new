import { useState, useEffect } from "react";

export default function useFetch(url, interval = null) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let timer;

    async function fetchData() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch");
        const json = await res.json();
        setData(json);
        setError(null);
      } catch (err) {
        setError(err.message);
      }
    }

    fetchData();

    if (interval) {
      timer = setInterval(fetchData, interval);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [url, interval]);

  return { data, error };
}
