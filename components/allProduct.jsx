import {useEffect, useState } from "react";
import SingleProduct from "./singleProduct";
import "./singleProduct";
 
import { useTheme } from "../hooks/useTheme";

export default function allProduct() {
  const [dataa, Setdata] = useState([]);
  const [query, setQuery] = useTheme()
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        Setdata(data);
         
      });
  }, []);

  useEffect(() => {
  setQuery("");
}, []);


  return (
    <div className="allProduct">
      {dataa.products
        ?.filter((element) => (element.category.includes(query) || element.title.toLowerCase().replace(/\s+/g, '').includes(query.toLowerCase().replace(/\s+/g, ''))))
        .map((el) => {
          return (
            <SingleProduct
              key={el.id}
              id={el.id}
              images={el.images[0]}
              title={el.title}
              price={el.price}
              rating={el.rating}
              category={el.category}
              alldata={el}
            />
          );
        })}
    </div>
  );
}
