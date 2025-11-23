import './App.css';
import Dashboard from './pages/Dashboard';
import Product from './pages/product/Main';
import OrderMain from './pages/order/Main';
import Customer from './pages/customer/Main';
import Supplier from './pages/supplier/Main';
import AddProduct from './pages/product/Add';
import Layout from './layout/MainLayout';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';



function App() {
    const router = createBrowserRouter(

        [
            {
                path: "/",
                element: <Layout />,
                children: [
                    {
                        path: "/",
                        element: <Dashboard />
                    },
                    {
                        path: "/products",
                        element: <Product />
                    },
                    {
                        path: "/products/add",
                        element: <AddProduct />
                    },
                    {
                        path: "/orders",
                        element: <OrderMain />
                    },
                    {
                        path: "/customers",
                        element: <Customer />
                    },
                    {
                        path: "/supplier",
                        element: <Supplier />
                    },
                ],
            },

        ]);
    return <RouterProvider router={router} />


}

export default App;
