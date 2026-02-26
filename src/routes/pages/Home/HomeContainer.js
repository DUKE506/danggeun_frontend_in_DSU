import React, { useEffect, useState } from "react";
import HomePresenter from "./HomePresenter";

const HomeContainer = () => {
  const [list, setList] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      getData();
    }, 3000);
  }, []);

  const getData = async () => {
    const res = await fetch("http://localhost:3333/products", {
      method: "GET",
    });
    const data = await res.json();

    setList(data.resultData);
  };

  return list.length < 1 ? (
    <div>로딩중...</div>
  ) : (
    <HomePresenter product={list} />
  );
};

export default HomeContainer;
