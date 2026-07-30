import { useEffect, useState } from "react";

// Tries the real API; falls back to mock data if the backend isn't running yet.
// This lets `npm run dev` on the frontend work standalone during early development.
export function useApiData(fetchFn, mockData) {
  const [data, setData] = useState(mockData);
  const [usingMock, setUsingMock] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchFn()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setUsingMock(false);
        }
      })
      .catch(() => {
        // Backend not reachable — keep mock data
      });
    return () => { cancelled = true; };
  }, []);

  return { data, usingMock };
}
