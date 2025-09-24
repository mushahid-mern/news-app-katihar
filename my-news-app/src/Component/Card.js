import React from 'react';

const Card = ({ newsdata }) => {
  if (!newsdata) {
    return <h2 className="no-news">No News Available. Search something!</h2>;
  }

  return (
    <div className="cardContainer">
      {newsdata.map((curItem, index) => (
        <div className="cardContent" key={index}>
          {curItem.urlToImage && (
            <img src={curItem.urlToImage} alt="news" />
          )}
          <h3>{curItem.title}</h3>
          <p>{curItem.description}</p>
          <a href={curItem.url} target="_blank" rel="noreferrer">
            <button>Read More</button>
          </a>
        </div>
      ))}
    </div>
  );
};

export default Card;
