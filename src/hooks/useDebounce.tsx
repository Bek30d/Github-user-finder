import { useEffect, useState } from "react";

const useDebounce = (value: string, time: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, time);

    return () => clearTimeout(timeout);
  }, [value, time]);

  return debouncedValue;
};

export default useDebounce;
