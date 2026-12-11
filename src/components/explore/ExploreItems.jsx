import React from "react";
import { Link } from "react-router-dom";
import Skeleton from "../UI/Skeleton";  

import { useState, useEffect} from "react";
import axios from "axios";
import Countdown from "../UI/Countdown";

const ExploreItems = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [displayCards, setDisplayCards] = useState(8); // State to control the number of cards displayed

  const fetchData = async (filterValue) => {
    if (filterValue) {
      const response = await axios .get(`https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${filterValue}`);
      setItems(response.data);
      return;
    }
  

  try {const response = await axios.get(
    `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore`,
  );
  setItems(response.data)
} catch (error) {
  console.error("Error fetching data:',error")
  }
  };
  useEffect(() => {
    // Simulate an API call to fetch data
    
    fetchData().finally(() => setLoading(false)); // Set loading to false after data is fetched
  }, []);


  if (loading) {
    return (
      <div className="row">
        {new Array(8).fill(0).map((_, index) => (
          <div className="col-12 col-sm-6 col-lg-3" key={index}>
            <Skeleton />
          </div>
        ))}
      </div>
    );
  }
  
  return (
    <>
      <div>
        <select id="filter-items" defaultValue="" onChange={(event) => fetchData(event.target.value)}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {items.slice(0, displayCards).map((item, index) => (
        <div
          key={index}
          className="d-item col-12 col-sm-6 col-lg-3"
          style={{ display: "block", backgroundSize: "cover" }}
        >
          <div className="nft__item">
            <div className="author_list_pp">
              <Link
                to={`/author/${item.authorId}`}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <img className="lazy" src={item.authorImage} alt="" />
                <i className="fa fa-check"></i>
              </Link>
            </div>
           <Countdown
           expiryDate={item.expiryDate} 
/> 

            <div className="nft__item_wrap">
              <div className="nft__item_extra">
                <div className="nft__item_buttons">
                  <button>Buy Now</button>
                  <div className="nft__item_share">
                    <h4>Share</h4>
                    <button type="button" target="_blank" rel="noreferrer">
                      <i className="fa fa-facebook fa-lg"></i>
                    </button>
                    <button type="button" target="_blank" rel="noreferrer">
                      <i className="fa fa-twitter fa-lg"></i>
                    </button>
                    <button type="button" target="_blank" rel="noreferrer">
                      <i className="fa fa-envelope fa-lg"></i>
                    </button>
                  </div>
                </div>
              </div>
              <Link to={`/item-details/${item.nftId}`}>
                <img src={item.nftImage} className="lazy nft__item_preview" alt="" />
              </Link>
            </div>
            <div className="nft__item_info">
              <Link to={`/item-details/${item.nftId}`}>
                <h4>{item.title}</h4>
              </Link>
              <div className="nft__item_price">{item.price} ETH</div>
              <div className="nft__item_like">
                <i className="fa fa-heart"></i>
                <span>{item.likes}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
      {displayCards < items.length && (
      <div onClick={() => setDisplayCards(displayCards + 4)} className="col-md-12 text-center">
        <Link to="" id="load-more" className="btn-main lead">
          Load more
        </Link>
      </div>
      )}
    </>
  );
}


export default ExploreItems;
