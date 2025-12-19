import Ratings from "./Ratings";

function CustomersReview({ productDetails }) {
  const { reviews } = productDetails;
  const {
    rating,
    comment,
    date,
    reviewerName: name,
    reviewerEmail: email,
  } = reviews[0];
  const dateConversion = new Date(date);

  return (
    <section>
      <div className=" bg-slate-900/50 border border-amber-700 text-slate-200 py-4 px-8 rounded-2xl  mt-10 mb-8">
        <div className=" mt-6">
          <h3 className="text-xl sm:text-2xl tracking-wide text-slate-200">
            {name}
          </h3>
          <p className="text-amber-700 text-xs sm:text-sm">{email}</p>
        </div>
        <div className=" flex items-center gap-2">
          <span className="text-slate-200/25 sm:text-sm">
            {dateConversion.toLocaleString()}
          </span>
          <Ratings rating={rating} />
        </div>
        <p className="text-lg">{comment}</p>
      </div>
    </section>
  );
}

export default CustomersReview;
