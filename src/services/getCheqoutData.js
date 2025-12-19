// const CHEQOUT_URL = "https://api.escuelajs.co/api/v1/products";
const CHEQOUT_URL = "https://dummyjson.com/products";

export const getCheqoutData = async function () {
  try {
    const res = await fetch(CHEQOUT_URL);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    return data;
  } catch (err) {
    console.log(err);
  }
};

// export const getCheqoutDataByID = async function (id) {
//   const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
//   const data = await res.json();
//   return data;
// };
