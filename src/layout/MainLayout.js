import React from "react";
import Menu from "./Menu";
import Header from "./Header";
import Footer from "./footer";
import { Outlet } from "react-router-dom";

const Layout=()=>{
    return(
         <>
            <div id="wrapper">
            <Menu />
                <div id="content-wrapper" className="d-flex flex-column">
                    <div id="content">
                        <Header />

                        <div className="container-fluid">
        <Outlet />
                        </div>
                    </div>

                   
                    <Footer />

                </div>


            </div>
        </>
    );
};
export default Layout;