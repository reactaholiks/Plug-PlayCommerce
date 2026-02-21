import { useEffect, useState } from "react";

export const FetchData = (url, options = {}) => {
  const [fetchData, setFetchData] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        setFetchData(data);
      } catch (error) {
        console.log("error");
      } finally {
        console.log("fetch attempt finished");
      }
      
    };
    fetchContent();
  }, [url]);
  return fetchData;
};
