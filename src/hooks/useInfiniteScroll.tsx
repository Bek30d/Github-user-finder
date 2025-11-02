import { useState, useEffect, useRef, useCallback } from "react";
import type { GithubRepo } from "../types";

const useInfiniteScroll = (
  fetchMoreData: (page: number) => Promise<GithubRepo[]>
) => {
  const [page, setPage] = useState(2);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef(null);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting && hasMore && !loading) {
        console.log("yes");
        setPage((prevPage) => prevPage + 1);
      }
    },
    [hasMore, loading]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    });

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(observerRef.current);
      }
    };
  }, [handleObserver]);

  useEffect(() => {
    if (page > 1 || (page === 1 && !loading)) {
      setLoading(true);
      fetchMoreData(page)
        .then((newData) => {
          if (newData.length === 0) {
            setHasMore(false);
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
          setLoading(false);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, fetchMoreData]);

  const reset = useCallback(() => {
    setHasMore(true);
    setPage(2);
  }, []);

  return { loading, hasMore, observerRef, reset };
};

export default useInfiniteScroll;
