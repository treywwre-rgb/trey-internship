import React from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { Link } from "react-router-dom";
import axios from "axios";
import AuthorImage from "../images/author_thumbnail.jpg";
import { useParams } from "react-router-dom";

const Author = () => {  
const [loading, setLoading] = React.useState(true);
const [authorData, setAuthorData] = React.useState(null);
const { id } = useParams();

  React.useEffect(() => {
  const fetchAuthorData = async () => {
    setLoading(true);

    try {
      const response = await axios.get(
        `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${id}`
      );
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
    return <div>Loading...</div>;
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
                          ${authorData ? authorData.authorName : "Author Name"}{" "}
                          <span className="profile_username">${authorData ? authorData.authorUsername : "Author Username"}</span>
                          <span id="wallet" className="profile_wallet">
                           ${authorData ? authorData.authorAddress : "Author Address"}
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
                      <div className="profile_follower">${authorData ? authorData.authorFollowers : "0"}</div>
                      <Link to="#" className="btn-main">
                        Follow
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems />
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
