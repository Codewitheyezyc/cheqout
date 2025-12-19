import { getCheqoutData } from "../../services/getCheqoutData";

export async function loader() {
  const data = await getCheqoutData();
  return data;
}
