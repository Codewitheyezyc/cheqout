export async function loader({ params }) {
  const res = await fetch(`https://dummyjson.com/products/${params.id}`);
  if (!res.ok) {
    throw new Response("Product Not Found", { status: 404 });
  }

  return res.json();
}
