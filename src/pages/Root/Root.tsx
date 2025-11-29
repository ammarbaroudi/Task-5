import axios from "axios"
import { Outlet, useNavigate,NavLink } from "react-router-dom"
import Logo from "/assets/images/logo.png";
import { BsBoxes } from "react-icons/bs";
import { FaRegBookmark } from "react-icons/fa";

import { MdOutlineLogout } from "react-icons/md";

import styles from "./Root.module.css"
import { Col, Container, Row } from "react-bootstrap";
function Root() {
  const navigate=useNavigate()
  const signout=()=>{
axios.post("https://dashboard-i552.onrender.com/api/logout",null,
{
  headers:{
    "Accept":"application/json",
    Authorization:`Bearer ${localStorage.getItem("token")}` 
  }
}

).then(res=>{console.log(res)
localStorage.removeItem("token")
localStorage.removeItem("name")
localStorage.removeItem("profileImage")
navigate("/") 
})
}
const name= localStorage.getItem("name");
const image= localStorage.getItem("profileImage")||"";;
  return (
    

    


    <Container className="m-0 p-0"
   style={{minHeight:"100vh"}}
>
      
    <Row  >
<Col lg={3} md={4} sm={6} >
          <div
      style={{
        backgroundColor: "#F2EAE1",
      height: "100%",
      }}
      className="d-flex flex-column align-items-center  px-5"
    >
    <img src={Logo} className="mb-5 mt-2 border-5 border-start border-warning ps-3" />
      <img src={image} alt=""   style={{
    width: "120px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "50%",
    border: "1px solid transparent",
    
  }}
  className="mb-3 mb-2"
  />

      <h5 className="fw-bold mb-5">{name}</h5>
      
  
  
<NavLink
  to="/dashboard"
  end
  className={({ isActive }) =>
    `menu-item d-flex justify-content-between align-items-center mb-3 text-decoration-none px-5 py-2 text-black fw-medium rounded-2 ${
      isActive ? styles.active : ""
    }`
  }
>
  <div className="icon me-3"><BsBoxes size={30} /></div>
  <span className="label">Products</span>
</NavLink>


<NavLink
  to="/dashboard/favorites"
  className={({ isActive }) =>
    `menu-item d-flex justify-content-between align-items-center mb-3 text-decoration-none px-5 py-2 text-black fw-medium rounded-2 ${
      isActive ? styles.active : ""
    }`
  }
>
  <div className="icon me-3"><FaRegBookmark size={20} /></div>
  <span className="label">Favorites</span>
</NavLink>


<NavLink
  to="/dashboard/orders"
  className={({ isActive }) =>
    `menu-item d-flex justify-content-between align-items-center mb-3 text-decoration-none px-5 py-2 text-black fw-medium rounded-2 ${
      isActive ? styles.active : ""
    }`
  }
>
  <div className="icon me-3 border-0"><FaRegBookmark size={20} /></div>
  <span className="label">Order List</span>
</NavLink>
  
      <div onClick={signout} className="mt-auto d-flex justify-contnet-between gap-4 align-items-center btn">
      <span  className="border-0 fs-5 fw-medium btn ">Logout</span>
      <MdOutlineLogout size={30}/> 
      </div>
    </div>
</Col>
<Col lg={9} md={8} sm={6}  
 
>

      <Outlet/>
</Col>
      </Row>
      </Container>






 
  )
}

export default Root
