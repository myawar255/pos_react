import logo from './logo.svg';
import './App.css';
import Header from './layout/Header';
import Dashboard from './pages/Dashboard';
import Footer from './layout/footer';
import Menu from './layout/Menu';
import Product from './pages/product/Main';
import OrderMain from './pages/order/Main';
import Customer from './pages/customer/Main';
import Supplier from './pages/supplier/Main';
import AddProduct from './pages/product/Add';



function App() {
    return (
        <>
            <div id="wrapper">
            <Menu />
                <div id="content-wrapper" className="d-flex flex-column">
                    <div id="content">
                        <Header />

                        <div className="container-fluid">

                            {/* <Dashboard /> */}
                            {/* <Product /> */}
                            {/* <OrderMain /> */}
                            {/* <Customer /> */}
                            {/* <Supplier /> */}
                            <AddProduct />
                        </div>
                    </div>

                   
                    <Footer />

                </div>


            </div>
        </>
    );
}

export default App;
