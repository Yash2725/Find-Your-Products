import { Fragment } from "react"
import "./singleProduct.css"
import { Link } from "react-router-dom"
export default function singleProduct({id,images,title,price,rating,category,alldata}) {
  return (
    
    <Link className='card' to={`/${id}`} state={{alldata}} >
      <img className="img" src={images} alt="images" /> 
       <p>Name :<b> {title}</b></p>
       <p>price : <b><i>{price}</i></b></p>
       <p>rating : <b>{rating}</b></p>
       <p>category : <b>{category}</b></p>
    </Link>
     
    
    
  )
}
