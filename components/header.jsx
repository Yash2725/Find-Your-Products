 
import { useTheme } from "../hooks/useTheme"
import "./singleProduct.css"
 
export default function header( ) {
  const [query, setQuery] = useTheme()
  return (
    <div className='header'> 
      <input type="text" onChange={((e)=>setQuery(e.target.value))} placeholder="Find your Product" />
    </div>
  )
}
