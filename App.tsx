import React from "react";
import Dashboard from "./screens/Dashboard";
import { ProductContentProvider } from "./context/ProductContentContext";

const App: React.FC = () => {
  return (
    <ProductContentProvider>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Dashboard
            user={{ name: "Demo User", shopName: "Demo Shop" } as any}
            language="English"
            onLogout={() => console.log("logout")}
          />
        </div>
      </div>
    </ProductContentProvider>
  );
};

export default App;
