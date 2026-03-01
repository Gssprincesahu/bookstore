import React from 'react'
import { Link, useLocation, useNavigate } from "react-router-dom";
import Login from "./Login";
import axios from "axios" 
import toast from 'react-hot-toast';
import { useForm } from "react-hook-form"

function Signup() {


  const {
          register,
          handleSubmit,
          formState: { errors },
      } = useForm()
  
      const onSubmit = async (data) => {
        const userinfo={
          fullname: data.fullname,
          email: data.email,
          password: data.password,
        }
        axios.post("http://localhost:4000/user/signup", userinfo)
        .then((res) => {
          console.log(res.data)
          if(res.data){
            toast.success("Signup successfully");
            
          }
          localStorage.setItem("Users",JSON.stringify(res.data.user));
        })
        .catch((err)=> {
          if(err.response){
             toast.error("Error: "+ err.response.data.message);
          }
        })
      };
  return (
    <>
      <div className="flex h-screen items-center justify-center">
        <div id="my_modal_4" className='border-2 border-gray-300 rounded-lg p-6 shadow-lg'>
          <div className=' bg-amber-5 rounded-lg  p-6 shadow-lg'>
            <form onSubmit={handleSubmit(onSubmit)} method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <Link to="/" className="btn btn-lg btn-circle btn-ghost  relative left-72 top-0">✕</Link>
           
            <h3 className="font-bold text-lg">Signup</h3>
            <div className='mt-4 space-y-2'>
              <span>Name</span>
              <br />
              <input type="text"
                placeholder="Enter your name"
                className="w-80 px-3 py-1 border rounded-md outline-none" 
                {...register("fullname", { required: true })}/>
                {errors.fullname && <span className='text-sm text-red-500'>This field is required</span>}
              <br />
              <span>Email</span>
              <br />
              <input type="email"
                placeholder="Enter your email"
                className="w-80 px-3 py-1 border rounded-md outline-none"
                {...register("email", { required: true })} />
                {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
              <br/>
              <span>Password</span>
              <br />
              <input
                type="password"
                placeholder=" Enter your password"
                className="w-80 px-3 py-1 border rounded-md outline-none"
                {...register("password", { required: true })}
              />
              {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
              <br />
            </div>

            <div className='flex justify-around mt-4'>
              <button className='bg-pink-500 text-white  rounded-md px-3py-1 hover:bg-pink-700 duration-200 w-20 h-8'>
                Signup
              </button>
              <p>
                Have an account?{" "}
                <button
                  className="underline text-blue cursor-pointer"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  Login
                </button>{" "}
                <Login />
              </p>
            </div>
             </form>
          </div>
        </div>
      </div >
    </>
  )
}

export default Signup;
