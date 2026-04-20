import { useState } from "react";
import { useDispatch } from "react-redux";
import { setCompanyData, setDistrictData, setLocationData, setModelData } from "../redux/adminSlices/adminDashboardSlice/CarModelDataSlice";
import { setWholeData } from "../redux/user/selectRideSlice";

const useFetchLocationsLov = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchLov = async (): Promise<void> => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/getVehicleModels", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        const data: any[] = await res.json();

        const models = data.filter((cur) => cur.type === "car").map((cur) => cur.model);
        dispatch(setModelData(models));

        const brand = data.filter((cur) => cur.type === "car").map((cur) => cur.brand);
        const uniqueBrand = brand.filter((cur: string, index: number) => {
          return brand.indexOf(cur) === index;
        });
        dispatch(setCompanyData(uniqueBrand));

        const locations = data.filter((cur) => cur.type === "location").map((cur) => cur.location);
        dispatch(setLocationData(locations));

        const districts = data.filter((cur) => cur.type === "location").map((cur) => cur.district);
        const uniqueDistricts = districts.filter((cur: string, idx: number) => {
          return districts.indexOf(cur) === idx;
        });
        dispatch(setDistrictData(uniqueDistricts));

        const wholeData = data.filter((cur) => cur.type === "location");
        dispatch(setWholeData(wholeData));

      } else {
        console.log("no data found");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return { fetchLov, isLoading };
};

export default useFetchLocationsLov;