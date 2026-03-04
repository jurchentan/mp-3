import Header from "./components/header";
import Footer from "./components/footer";
import Nav from "./components/nav";
import Home from "./components/mains/Home";
import Education from "./components/mains/Education";
import Experience from "./components/mains/Experience";
import Lang from "./components/mains/Lang";
import Skills from "./components/mains/Skills";
import Proj from "./components/mains/Proj";
import {RouterProvider} from "react-router";

import {createBrowserRouter, Route, Routes} from "react-router";

function Root(){
      return(
          <div id="page-wrapper">
                <Header/>
                <div id="nav-main">
                    <Nav/>

                    <Routes>
                          <Route
                              path={"/"}
                              element={<Home/>}
                          />
                          <Route
                                path={"education.html"}
                                element={<Education/>}
                          />
                          <Route
                              path={"experience.html"}
                              element={<Experience/>}
                          />
                          <Route
                              path={"lang.html"}
                              element={<Lang/>}
                          />
                          <Route
                              path={"proj.html"}
                              element={<Proj/>}
                          />
                          <Route
                              path={"skills.html"}
                              element={<Skills/>}
                          />
                    </Routes>
                </div>
                <Footer/>
          </div>
      )
}

const router=createBrowserRouter(
    [{path:"*",Component:Root}]
)

export default function App() {

      return (
            <>
                  <RouterProvider router={router}/>
            </>
      )
}

