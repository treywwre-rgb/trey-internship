import React, { useEffect } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import nftImage from "../images/nftImage.jpg";
import axios from "axios";
import Skeleton from "../components/UI/Skeleton";


const ItemDetails = () => {
  const [itemData, setItemData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const { id } = useParams();
  useEffect(() => {
    setLoading(true);
    const fetchItemData = async () => {
      try {
        console.log("NFT ID:", id);
        const response = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails?nftId=${id}`
        );
        
        setItemData(response.data);
        console.log(response.data)
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchItemData();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <Skeleton width="100%" height="400px" borderRadius="8px" />
        <Skeleton width="200px" height="24px" borderRadius="4px" />
        <Skeleton width="100%" height="100px" borderRadius="4px" />
      </div>
    );
  }
  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center">
                <img
                  src={itemData ? itemData.nftImage : nftImage}
                  className="img-fluid img-rounded mb-sm-30 nft-image"
                  alt=""
                />
              </div>
              <div className="col-md-6">
                <div className="item_info">
                  <h2>{itemData ? itemData.title : "NFT Title"}</h2>

                  <div className="item_info_counts">
                    <div className="item_info_views">
                      <i className="fa fa-eye"></i>
                      {itemData ? itemData.views : 0}
                    </div>
                    <div className="item_info_like">
                      <i className="fa fa-heart"></i>
                      {itemData ? itemData.likes : 0}
                    </div>
                  </div>
                  <p>
                    {itemData ? itemData.description || "No description available for this NFT." : "No description available for this NFT."}
                  </p>
                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to={`/author/${itemData ? itemData.ownerId : ""}`}>
                            <img className="lazy" src={itemData ? itemData.ownerImage : AuthorImage} alt="" />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${itemData ? itemData.ownerId : ""}`}>
                            {itemData ? itemData.ownerName : "Creator"}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div></div>
                  </div>
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <h6>Creator</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to={`/author/${itemData ? itemData.creatorId : ""}`}>
                            <img className="lazy" src={itemData ? itemData.creatorImage : AuthorImage} alt="" />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${itemData ? itemData.creatorId : ""}`}>
                            {itemData ? itemData.creatorName: "Creator"}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="spacer-40"></div>
                    <h6>Price</h6>
                    <div className="nft-item-price">
                      <img src={EthImage} alt="" />
                      <span>{itemData ? itemData.price : 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
