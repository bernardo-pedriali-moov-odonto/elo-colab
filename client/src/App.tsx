import { Switch, Route } from "wouter";
import { LazyMotion, domAnimation } from "framer-motion";
import NotFound from "@/pages/not-found";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Router />
    </LazyMotion>
  );
}

export default App;
