import { SetStateAction } from "react";
import { CarModel } from "./props";
import { fetchGetCars } from "../../api/getCars";


export const loadCarData = async (id: number, setCarData: React.Dispatch<React.SetStateAction<CarModel>>)=> {
    const response = await fetchGetCars(id);
    try {
        if(response){
        setCarData(response);
    }
    } catch (error) {
        
    }

}

export const handlePreviousItem = async (carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    try {
        if(carData && carData?.id > 1){
            const response = await fetchGetCars(carData.id - 1);
            if(response){
                setCarData(response);
            }
        }
        
    } catch (error) {
        console.log("erro ao chamar a api", error);
        setCarData(null);
    }
};
export const handleNextItem = async (carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
     try {
        if(carData && carData?.id < 10){
            const response = await fetchGetCars(carData.id + 1);
            if(response){
                setCarData(response);
            }
        }
        
    } catch (error) {
        console.log("erro ao chamar a api", error);
        setCarData(null);
    }
};

