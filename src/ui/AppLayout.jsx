import { Outlet, useNavigation } from "react-router-dom";
import Header from "../components/Header";
import Loading from "../components/Loading";

function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <div className="min-h-screen bg-slate-950 overflow-y-scroll scrollbar-none no-scrollbar">
      {isLoading && <Loading />}
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
