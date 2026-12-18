
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { api } from "@/lib/api";

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [services, setServices] = useState([]);
  const [pillars, setPillars] = useState([]);

  const [servicesLoading, setServicesLoading] = useState(true);
  const [pillarsLoading, setPillarsLoading] = useState(true);

  const [servicesError, setServicesError] = useState("");
  const [pillarsError, setPillarsError] = useState("");

  const fetchServices = useCallback(async () => {
    try {
      setServicesLoading(true);
      setServicesError("");

      const result = await api.getServices();

      setServices(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      console.error("Services API error:", error);
      setServicesError(error.message || "Unable to load services");
    } finally {
      setServicesLoading(false);
    }
  }, []);

  const fetchPillars = useCallback(async () => {
    try {
      setPillarsLoading(true);
      setPillarsError("");

      const result = await api.getPillars();

      setPillars(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      console.error("Pillars API error:", error);
      setPillarsError(error.message || "Unable to load pillars");
    } finally {
      setPillarsLoading(false);
    }
  }, []);

  const refreshSiteData = useCallback(async () => {
    await Promise.all([fetchServices(), fetchPillars()]);
  }, [fetchServices, fetchPillars]);


const [footer, setFooter] = useState(null);

useEffect(() => {
  refreshSiteData();
}, [refreshSiteData]);

useEffect(() => {
  const fetchFooter = async () => {
    try {
      const result = await api.getFooter();
      setFooter(result.data || null);
    } catch (error) {
      console.error("Footer API error:", error);
    }
  };

  fetchFooter();
}, []);



// useEffect(() => {
//   const fetchSiteData = async () => {
//     try {
//       setServicesLoading(true);
//       setServicesError(null);

//       const [servicesResponse, footerResponse] =
//         await Promise.all([
//           api.getServices(),
//           api.getFooter(),
//         ]);

//       setServices(
//         Array.isArray(servicesResponse.data)
//           ? servicesResponse.data
//           : []
//       );

//       setFooter(footerResponse.data || null);
//     } catch (error) {
//       console.error("Error fetching site data:", error);
//       setServicesError(error.message);
//     } finally {
//       setServicesLoading(false);
//     }
//   };

//   fetchSiteData();
// }, []);


//   useEffect(() => {
//     refreshSiteData();
//   }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{
        services,
        pillars,

        servicesLoading,
        pillarsLoading,

        servicesError,
        pillarsError,
 footer,
        refreshServices: fetchServices,
        refreshPillars: fetchPillars,
        refreshSiteData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const context = useContext(SiteDataContext);

  if (!context) {
    throw new Error(
      "useSiteData must be used inside SiteDataProvider"
    );
  }

  return context;
}
