import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css"
import Logo from "/assets/images/logo.png";
import { Button, Card,Form as RBForm } from "react-bootstrap";
import type { LoginInterface } from "../../Interfaces/Interface";
function Login() {
  const [data, setdata] = useState({
    email: "",
    password: "",
  });

      const [formData, setFormData] = useState<LoginInterface>({
       email: "",
       password: "",

     });
  const navigate = useNavigate();

  useEffect(() => {
    if (data.email != "") {
      axios
        .post("https://dashboard-i552.onrender.com/api/login", data, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          console.log(res);
          localStorage.setItem("token", res.data.token);
          console.log(res.data.user["user_name"])
          localStorage.setItem("name", res.data.user["user_name"]);
          localStorage.setItem("profileImage",  res.data.user["profile_image_url"]);
          navigate("/dashboard");
        });
    }
  }, [data]);

  const sendData = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setdata(formData);
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Card className=" px-4 py-5 text-center rounded-4">
        <div className="mb-5">
          <img src={Logo} />
        </div>
        <h4 className="fw-semibold">SIGN IN</h4>
        <p className="px-5 text-black-50 mb-5">Enter your credentials to access your account</p>

<RBForm onSubmit={sendData}>

<div className="mb-3">
           <div className="text-start">
            <label className="form-label fw-semibold text-left text-black-50 

 ">Email</label>
          </div>
               <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              className="p-2 border border-secondary-subtle rounded-1 w-100"
              />
              </div>
              <div className="mb-3">
         <div className="text-start">
            <label className="form-label fw-semibold text-left text-black-50

 ">Password</label>
          </div>
           <input
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password: e.target.value,
                  })
                }
                className="p-2 border border-secondary-subtle rounded-1 w-100"
                />

                </div>

              
   <Button className="w-100 mb-4 btn button border-0 p-3"   variant="primary" type="submit">
        SIGN IN
      </Button>
              </RBForm>
        <p className="text-black-50 fw-semibold ">
          Don’t have an account? <Link className="createBtn" to="/signup"> Create one </Link>
        </p>
      </Card>
    </div>
  );
}

export default Login;
