import {Route, Routes} from "react-router";
import Home from "./pages/Home.tsx";
import {routes} from "./helpers/routes.ts";
import Navbar from "./components/Navbar.tsx";
import About from "./pages/About.tsx";
import Events from "./pages/Events.tsx";
import Pricing from "./pages/Pricing.tsx";
import SchoolWorkshops from "./pages/SchoolWorkshops.tsx";
import Footer from "./components/Footer.tsx";
// import Contact from "./pages/Contact.tsx";
import { Cgv } from "./pages/statics/Cgv.tsx";
import PrivacyPolicy from "./pages/statics/PrivacyPolicy.tsx";
import MentionsLegales from "./pages/statics/LegalNotice.tsx";

function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route index element={<Home/>} path={routes.home.path} />
        <Route element={<About/>} path={routes.about.path} />
        <Route element={<Events/>} path={routes.events.path} />
        <Route element={<Pricing/>} path={routes.pricing.path} />
        <Route element={<SchoolWorkshops/>} path={routes.school_workshops.path} />
        {/* <Route element={<Contact/>} path={routes.contact.path} /> */}

        {/* Static pages */}
        <Route element={<Cgv />} path={routes.cgv.path} />
        <Route element={<PrivacyPolicy />} path={routes.privacy.path} />
        <Route element={<MentionsLegales />} path={routes.legalNotice.path} />

      </Routes>
      <Footer/>
    </>
  )
}

export default App
