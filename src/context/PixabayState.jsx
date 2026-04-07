import React, { useEffect } from "react";
import PixabayContext from "./PixabayContext.jsx";

const PixabayState = (props) => {
  const [imageData, setimageData] = React.useState([]);
  const [query , setQuery] = React.useState("yellow+flowers");

  const apiKey = "55304634-3cd3d2a09666acfdf3705e524";
  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch(
        `https://pixabay.com/api/?key=${apiKey}&q=${query}&image_type=photo&per_page=100`,
      );
      const data = await api.json();
      setimageData(data.hits);
      console.log(data);
    };
    fetchData();
  }, [query]);

  const fetchImageByCategory = async (cat) => {
    const api = await fetch(
      `https://pixabay.com/api/?key=${apiKey}&q=${cat}&image_type=photo&per_page=100`,
    );
    const data = await api.json();
    setimageData(data.hits);
    console.log(data);
  }


  return (
    <PixabayContext.Provider value={{ imageData, fetchImageByCategory , setQuery }}>
      {props.children}
    </PixabayContext.Provider>
  );
};

export default PixabayState;
