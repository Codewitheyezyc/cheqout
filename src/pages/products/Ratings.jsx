import oneStar from "../../assets/images/ratings/1star.png";
import twoStars from "../../assets/images/ratings/2stars.png";
import threeStars from "../../assets/images/ratings/3stars.png";
import fourStars from "../../assets/images/ratings/4stars.png";
import fiveStars from "../../assets/images/ratings/5stars.png";
function Ratings({ rating }) {
  return (
    <>
      {1 === rating && (
        <img className="sm:w-18 object-cover sm:h-18 w-12 h-12" src={oneStar} />
      )}
      {2 === rating && (
        <img
          className="sm:w-18 object-cover sm:h-18 w-12 h-12"
          src={twoStars}
        />
      )}
      {3 === rating && (
        <img
          className="sm:w-18 object-cover sm:h-18 w-12 h-12"
          src={threeStars}
        />
      )}
      {4 === rating && (
        <img
          className="sm:w-18 object-cover sm:h-18 w-12 h-12"
          src={fourStars}
        />
      )}
      {5 === rating && (
        <img
          className="sm:w-18 object-cover sm:h-18 w-12 h-12"
          src={fiveStars}
        />
      )}
    </>
  );
}

export default Ratings;
