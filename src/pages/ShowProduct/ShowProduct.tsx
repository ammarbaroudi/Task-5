import { useEffect, useState } from "react"
import type { Item } from "../../Interfaces/Interface"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"

import { MdKeyboardArrowLeft } from "react-icons/md";

const ShowProduct = () => {
  const navigate=useNavigate()
    const [item,setItem]=useState<Item>()
    const params=useParams()
    useEffect(()=>{
        axios.get(`https://dashboard-i552.onrender.com/api/items/${params.id}`, {
            headers:{
                "Authorization":`Bearer ${localStorage.getItem("token")}`,
                "Accept":"application/json"
            }
        }).then(res=>{console.log(res)
            setItem(res.data)
        })
        .catch(err=>console.log(err))
    },[])


    
  return (
    <div       className="ps-5 "
      style={{ minHeight: "100vh", paddingTop:"20px" }}
      >
  <button style={{
    background:"none",
    color:"black",
    borderRadius:"50%",

  }}
  onClick={
    ()=>{

      {navigate("/dashboard")}
    }
  }
  >
  <MdKeyboardArrowLeft size={30}  />
  </button>
        <div className="mt-4 fs-1 fw-semibold">

      {item?.name}
        </div>
        <div className="text-center"  >
     <img className="w-50" src={item?.image_url}/>
        </div>

        <div className="">

        
        <div className="mt-2 d-flex justify-content-between">
          <div>

          <span className="fs-2 fw-semibold me-2">Price:</span>
          <span className="text-black-50 fs-4">

     {item?.price}
          </span>
          </div>
          <div>

     <span className="fs-2 fw-semibold me-2">Added At:</span>
     <span className="text-black-50 fs-4" >

<span>
  {item?.created_at
    ? new Date(item.created_at).toLocaleDateString("en-CA")
    : ""}
</span>
     </span>
          </div>
        </div>
        <div className="mt-4 text-center">
<span className="fs-2 fw-semibold me-2"> Updated At:</span>
<span className="text-black-50 fs-4">

    <span>
  {item?.created_at
    ? new Date(item.updated_at).toLocaleDateString("en-CA")
    : ""}
</span>
</span>
        </div>
        </div>
    </div>
  )
}

export default ShowProduct
