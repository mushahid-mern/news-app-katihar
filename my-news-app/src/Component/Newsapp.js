import React, { useState, useEffect } from "react";
import Card from "./Card";
import "../index.css";

const Newsapp = () => {
  const [search, setSearch] = useState("india");
  const [newsdata, setNewsdata] = useState([]);
  const Api_key = "087527ed4f9648e69d4406d0b1628411";

  // ✅ Jab bhi search change ho, API call ho
  useEffect(() => {
    getdata();
  }, [search]);

  const getdata = async () => {
    try {
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${search}&apiKey=${Api_key}`
      );
      const jsondata = await response.json();
      console.log(jsondata.articles);
      setNewsdata(jsondata.articles || []);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  const handleinput = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div>
      {/* Navbar */}
      <nav>
        <div className="logo">Trendy News By Mushahid</div>

        <ul className="nav-links">
          <li><a href="#">All News</a></li>
          <li><a href="#">Trending</a></li>
        </ul>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search News"
            onChange={handleinput}
          />
          <button onClick={getdata}>Search</button>
        </div>
      </nav>

      {/* Headline */}
    <div className="head">
  <h2>🔥 Trending News</h2>
  <p>Stay informed with the latest updates around the world</p>
</div>


      {/* Category buttons */}
      <div className="category-btn">
        <button onClick={() => setSearch("sports")}>Sports</button>
        <button onClick={() => setSearch("politics")}>Politics</button>
        <button onClick={() => setSearch("entertainment")}>Entertainment</button>
        <button onClick={() => setSearch("health")}>Health</button>
        <button onClick={() => setSearch("fitness")}>Fitness</button>
      </div>

      {/* News Cards */}
      <div>
        {newsdata.length > 0 ? (
          <Card newsdata={newsdata} />
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No News Found
          </p>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <h2>Trendy News</h2>
          <p>Stay informed with the latest headlines around the world.</p>

          <div className="footer-links">
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>

          {/* Social Icons */}
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
          </div>

          <p className="footer-bottom">
            © {new Date().getFullYear()} Trendy News By Mushahid. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Newsapp;
