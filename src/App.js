
import React from "react";
import { BrowserRouter } from "react-router-dom";
import "./App.css";
import "./style.css";
import AppRoutes from "./routers/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;
