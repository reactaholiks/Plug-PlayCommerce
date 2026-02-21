import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { Provider } from "react-redux";
import { store } from "./store/store";
import MainLayout from "./layout/MainLayout";

function App() {
  return (
    <>
      <Provider store={store}>
        <Router>
          <MainLayout>
            <AppRoutes />
          </MainLayout>
        </Router>
      </Provider>
    </>
  );
}

export default App;
