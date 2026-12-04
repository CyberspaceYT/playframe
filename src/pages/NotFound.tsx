import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import CloudSky from "@/components/CloudSky";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#08080A]">
      <CloudSky style={{ width: "100%", height: "100%" }} />
    </main>
  );
};

export default NotFound;
