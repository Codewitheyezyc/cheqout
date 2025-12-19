function CategoriesCard({ image, text }) {
  return (
    <div className="flex flex-col items-center bg-slate-100/10 py-4 px-3.5 rounded-2xl ">
      <img
        src={image}
        className="w-[150px] h-[180px] object-contain p-4 bg-white rounded-2xl"
        alt="cards"
      />
      <p className="text-white pt-2 font-semibold">{text}</p>
    </div>
  );
}

export default CategoriesCard;
