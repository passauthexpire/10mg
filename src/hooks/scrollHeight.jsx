import { useState, useEffect } from "react";

export const useScrollHeight = (value) => {
  const [reachedScrollHeight, setReachedScrollHeight] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight;

      // Update the state when the scroll position reaches or exceeds the target value
      if (scrollPosition >= value && scrollPosition <= totalHeight) {
        setReachedScrollHeight(true);
      } else {
        setReachedScrollHeight(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [value]);

  return reachedScrollHeight;
};
