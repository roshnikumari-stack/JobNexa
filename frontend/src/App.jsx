
import { useEffect, useState } from "react";
import SplashScreen from "./SplashScreen";
import Home from "./Home";


function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return <Home />;
}

export default App;
