import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./components/App.jsx";
import { Provider } from "react-redux";
import { store } from "./store.js";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster
      position="top-center"
      gutter={12}
      containerStyle={{ margin: "8px " }}
      toastOptions={{
        success: { duration: 3000 },
        error: {
          duration: 5000,
        },
        style: {
          fontSize: "16px",
          maxWidth: "500px",
          padding: "16px 24px",
          backgroundColor: "#f8f9fa",
          color: "#495057",
        },
      }}
    />
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
