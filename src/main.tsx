import React from "react";
import ReactDOM from "react-dom/client";

import "./global.css";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import { LocalAuthProvider } from "./auth/LocalAuth";
import { QueryClient, QueryClientProvider } from "react-query";
import { Toaster } from "sonner";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      <QueryClientProvider client={queryClient}>
        <LocalAuthProvider>
          <AppRoutes />
          <Toaster visibleToasts={1} position="top-right" richColors />
        </LocalAuthProvider>
      </QueryClientProvider>
    </Router>
  </React.StrictMode>
);
