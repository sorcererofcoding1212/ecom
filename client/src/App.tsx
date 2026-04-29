import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import MerchantProfile from "./pages/MerchantProfile";
import MerchantPublishProduct from "./pages/MerchantPublishProduct";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AuthRoute } from "./components/AuthRoute";
import OrdersPage from "./pages/OrdersPage";

const App = () => {
  return (
    <div className="selection:bg-transparent">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/product/details/:productId"
          element={<ProductDetailPage />}
        />
        <Route
          path="/login"
          element={
            <AuthRoute>
              <LoginPage />
            </AuthRoute>
          }
        />
        <Route
          path="/merchant/publish/product"
          element={
            <ProtectedRoute>
              <MerchantPublishProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/merchant/profile"
          element={
            <ProtectedRoute>
              <MerchantProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/register"
          element={
            <AuthRoute>
              <RegisterPage />
            </AuthRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
