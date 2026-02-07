import { Switch, Route, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Features from "@/pages/Features";
import HowItWorks from "@/pages/HowItWorks";
import Pricing from "@/pages/Pricing";
import Testimonials from "@/pages/Testimonials";
import Signup from "@/pages/Signup";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/layout/Chatbot";
import MouseFollower from "@/components/effects/MouseFollower";

function App() {
  const [location] = useLocation();
  const isHomePage = location === "/";
  
  return (
    <div className={`bg-light dark:bg-dark text-dark dark:text-light font-inter transition-colors duration-300 ${isHomePage ? '' : 'min-h-screen'}`}>
      <MouseFollower />
      {/* Only show Navbar on non-home pages or if specifically required on home page sections */}
      {!isHomePage && <Navbar />}
      <main className={isHomePage ? 'h-screen' : ''}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/features" component={Features} />
          <Route path="/how-it-works" component={HowItWorks} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/testimonials" component={Testimonials} />
          <Route path="/signup" component={Signup} />
          <Route component={NotFound} />
        </Switch>
      </main>
      {/* Only show Footer on non-home pages or if specifically required on home page sections */}
      {!isHomePage && <Footer />}
      <Chatbot />
      <Toaster />
    </div>
  );
}

export default App;
