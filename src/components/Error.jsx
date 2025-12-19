import { useRouteError } from "react-router-dom";

function Error() {
  const error = useRouteError();

  return (
    <section>
      <div className="max-w-7xl mx-auto mt-40">
        <div className="text-slate-100 font-semibold text-xs sm:text-sm text-center">
          <p>{error.message}</p>
        </div>
      </div>
    </section>
  );
}

export default Error;
