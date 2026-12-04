import { Router as WouterRouter, Switch, Route } from "wouter";
import { LazyMotion, domAnimation } from "framer-motion";
import NotFound from "@/pages/not-found";
import Home from "./pages/Home";
import { BASE_PATH } from "@/lib/assets";

function Router() {
  return (
    <WouterRouter base={BASE_PATH}>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </WouterRouter>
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
