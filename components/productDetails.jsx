import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import "./singleProduct.css"

export default function productDetails() {
  // const productID = new URLSearchParams(location.search).get('name')
  // const productID = useParams();
  // console.log(productID); // it return the object {deatils:id'es}
  const { state } = useLocation();
  // console.log(state.allstate.alldata); // we can also destucture allstate.alldata from the useLocation()

  // const [state.alldata,Setstate.alldata] = useState([])
  // useEffect(()=>{
  //   fetch(`https://dummyjson.com/products/${productID.details}`)
  //   .then((res)=>res.json())
  // .then((state.alldata)=>{
  //   Setstate.alldata(state.alldata)
  // })
  // },[])
  return (
    <>
      {
        <div className="product-details-container">
          <p>
            <button onClick={() => history.back()}>back</button>
          </p>
          <div className="productDetails">
            <img src={state.alldata.thumbnail} alt="Thumbnail" />
            <div className="detail-text">
              <h1>
                Product Name:<i>{state.alldata.title}</i>
              </h1>
              <p>
                <b>
                  Price:<i>{state.alldata.price}</i>
                </b>
              </p>
              <p>
                <b>
                  discountPercentage:<i>{state.alldata.discountPercentage}</i> %
                </b>
              </p>
              <p>
                <b>
                  category:<i>{state.alldata.category}</i>
                </b>
              </p>
              <p>
                <b>
                  description:<i>{state.alldata.description}</i>
                </b>
              </p>
              <p>
                <b>
                  brand:<i>{state.alldata.brand}</i>
                </b>
              </p>
              {/* <p> <img src={state.alldata.meta.qrCode} alt="gch" /></p> */}
            </div>
          </div>
        </div>
      }
    </>
  );
}
