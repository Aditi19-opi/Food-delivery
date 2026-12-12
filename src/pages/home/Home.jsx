import React from "react";
import "./home.css";
import Header from "../../components/header/Header";
import Explore from "../../components/menu/Explore";
import HomeShowcase from "../../components/homeshowcase/HomeShowcase";
import AppDownload from "../../components/appdownload/AppDownload";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleCategorySelect = (nextCategory) => {
    const resolved =
      typeof nextCategory === "function" ? nextCategory("All") : nextCategory;
    if (!resolved || resolved === "All") {
      navigate("/menu");
    } else {
      navigate(`/menu/${encodeURIComponent(resolved)}`);
    }
  };

  return (
    <div>
      <Header />
      <Explore category="All" setcategory={handleCategorySelect} />
      <HomeShowcase />
      <AppDownload />
    </div>
  );
};

export default Home;
