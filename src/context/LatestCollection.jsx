import React, { useContext } from "react";
import { ShopContext } from "./ShopContext";
import Title from "../components/Title";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  // console.log(products)
  return (
    <div className="my-10">
      <div className="text-center py-3 text-3xl">
        <Title text1={"LATEST"} text2={"COLLECTION"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo rem
          ipsum assumenda nesciunt perferendis magni.
        </p>
      </div>
    </div>
  );
};

export default LatestCollection;
