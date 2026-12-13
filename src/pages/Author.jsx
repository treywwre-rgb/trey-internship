import React, { useEffect } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import AuthorItems from "../components/author/AuthorItems";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorImage from "../images/author_thumbnail.jpg";
import Skeleton from "../components/UI/Skeleton";

const Author = () => {
  const [loading, setLoading] = React.useState(true);
  const [authorData, setAuthorData] = React.useState(null);
  const [following, setFollowing] = React.useState(false)
  const { id } = useParams();

  useEffect(() => {
    const fetchAuthorData = async () => {
      setLoading(true);
      try{
        const response = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${id}`
        );
        console.log("Author ID:", id);
console.log("API Response:", response.data)
        setAuthorData(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthorData();
  }, [id]);

  if (loading) {
    return (
      <section className="container">
      <Skeleton width="150px" height="150px" borderRadius="50%" />
      <Skeleton width="200px" height="24px" borderRadius="4px" />
      </section>
    );
  }

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="d_profile de-flex">
                  <div className="de-flex-col">
                    <div className="profile_avatar">
                      <img
                        src={authorData ? authorData.authorImage : AuthorImage}
                        alt=""
                      />

                      <i className="fa fa-check"></i>
                      <div className="profile_name">
                        <h4>
                          {authorData ? authorData.authorName : "Author Name"}
                          <span className="profile_username">{authorData ? authorData.tag : "Author Username"}</span>
                          <span id="wallet" className="profile_wallet">
                           {authorData ? authorData.address : "Author Address"}
                          </span>
                          <button id="btn_copy" title="Copy Text">
                            Copy
                          </button>
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="profile_follow de-flex">
                    <div className="de-flex-col">
                      <div className="profile_follower">{authorData ?following ?  authorData.followers + 1 : authorData.followers : "0"}</div>
                      <Link to="#" className="btn-main" onClick={()=> setFollowing(prev=> !prev)}>
                        {following? "Unfollow" : "Follow"}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems authorData={authorData} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;
