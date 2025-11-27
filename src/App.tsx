import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './client/LandingPage';
import { SignUpPage } from './client/SignUpPage';
import { LoginPage } from './client/LoginPage';
import { Dashboard } from './client/Dashboard';
import { CategoryPage } from './client/CategoryPage';
import { StorePage } from './client/shop/pages/StorePage';
import { AccountOverview } from './client/account/AccountOverview';
import { ProfilePage } from './client/account/ProfilePage';
import { OrdersPage } from './client/account/OrdersPage';
import { AddressesPage } from './client/account/AddressesPage';
import { PaymentsPage } from './client/account/PaymentsPage';
import { SettingsPage } from './client/account/SettingsPage';
import { SupportPage } from './client/support/SupportPage';
import { ClientLayout } from './client/layout/ClientLayout';
import { ShopLayout } from './client/layout/ShopLayout';
import { AccountLayout } from './client/layout/AccountLayout';
import { CartSidebar } from './client/cart/CartSidebar';
import { CartProvider } from './client/cart/CartContext';
import { UserProvider } from './client/user/UserContext';

// Admin Imports
import { AdminLayout } from './admin/AdminLayout';
import { Overview as AdminOverview } from './admin/pages/Overview';
import { UsersPage as AdminUsersPage } from './admin/pages/Users';
import { BusinessesPage as AdminBusinessesPage } from './admin/pages/Businesses';
import { OrdersPage as AdminOrdersPage } from './admin/pages/Orders';
import { PayoutsPage as AdminPayoutsPage } from './admin/pages/Payouts';
import { ReportsPage as AdminReportsPage } from './admin/pages/Reports';

// Business Imports
import { BusinessLayout } from './business/layouts/BusinessLayout';
import { Dashboard as BusinessDashboard } from './business/pages/Dashboard';
import { Products as BusinessProducts } from './business/pages/Products';
import { Orders as BusinessOrders } from './business/pages/Orders';
import { Inventory as BusinessInventory } from './business/pages/Inventory';
import { Analytics as BusinessAnalytics } from './business/pages/Analytics';
import { CatalogImport } from './business/pages/CatalogImport';
import { PromotionsPage } from './business/pages/Promotions';
import { PayoutsPage } from './business/pages/Payouts';
import { MessagesPage } from './business/pages/Messages';
import { Settings } from './business/pages/Settings';
import { Hours } from './business/pages/Hours';

function App() {
  return (
    <CartProvider>
      <UserProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Client Routes with ClientLayout */}
            {/* Shop Routes with ShopLayout */}
            <Route element={<ShopLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/store/:storeId" element={<StorePage />} />
            </Route>

            {/* Client Routes with ClientLayout */}
            <Route element={<ClientLayout />}>
              <Route path="/category/:categoryId" element={<CategoryPage />} />

              {/* Account Routes with AccountLayout */}
              <Route path="/account" element={<AccountLayout />}>
                <Route index element={<AccountOverview />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="addresses" element={<AddressesPage />} />
                <Route path="payments" element={<PaymentsPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
            </Route>

            {/* Support Route */}
            <Route path="/support" element={<SupportPage />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="businesses" element={<AdminBusinessesPage />} />
              <Route path="orders" element={<AdminOrdersPage />} />
              <Route path="payouts" element={<AdminPayoutsPage />} />
              <Route path="reports" element={<AdminReportsPage />} />
            </Route>

            {/* Business (Seller) Routes */}
            <Route path="/seller" element={<BusinessLayout />}>
              <Route path="dashboard" element={<BusinessDashboard />} />
              <Route path="products" element={<BusinessProducts />} />
              {/* Placeholder routes for now */}
              <Route path="orders" element={<BusinessOrders />} />
              <Route path="inventory" element={<BusinessInventory />} />
              <Route path="analytics" element={<BusinessAnalytics />} />
              <Route path="import" element={<CatalogImport />} />
              <Route path="promotions" element={<PromotionsPage />} />
              <Route path="hours" element={<Hours />} />
              <Route path="payouts" element={<PayoutsPage />} />
              <Route path="messages" element={<MessagesPage />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>

          {/* Global Cart Sidebar */}
          <CartSidebar />
        </Router>
      </UserProvider>
    </CartProvider>
  );
}

export default App;
