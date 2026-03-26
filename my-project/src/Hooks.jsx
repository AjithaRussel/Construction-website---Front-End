
import React, { useState } from "react";

const RegisterForm = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Data:", formData);
    alert("Registration Successful");
  };

  return (
    <div className="flex items-center justify-center md:px-10 md:py-10 px-6 py-10">

      <div className="bg-white-80 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-80 md:w-96">

        <h2 className="text-3xl text-blue-950 font-bold text-center  italic">
          Register
        </h2><br/>


        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Enter your Name"
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-blue-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-purple-500"
          />

          <input
            type="text"
            name="phone"
            placeholder="Enter your Phone Number"
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-pink-500"
          />

          <button
            className="w-80 h-10 bg-orange-500  text-white py-2 rounded-lg font-semibold ">
            Register
          </button>

        </form>

      </div>

    </div>
  );
};

export default RegisterForm;





// import React, { useState } from "react";

// const RegisterForm = () => {

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData({
//       ...formData,
//       [name]: value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("User Data:", formData);

//     alert("Registration Successful");
//   };

//   return (
//     <>
    
//       <div className="flex flex-col items-center py-10 justify-items-center ">
//           {/* <div class="flex flex-row"> */}
//           {/* <div style={{ padding: "20px" }}> */}
//           <h2 className="md:text-3xl text-2xl text-blue-950 font-bold italic">Register Form</h2>
//           <br /><br />
//           <form onSubmit={handleSubmit} className="h-70 border-2">

//           <input type="text" name="name" placeholder="Enter your Name" onChange={handleChange}/><br /><br />

//           <input type="email" name="email" placeholder="Enter your Email" onChange={handleChange}/><br /><br />

//           <input className="w-70" type="text" name="phone" placeholder="Enter your phone Number" onChange={handleChange}/><br /><br />

//           <button className="bg-orange-500 hover:bg-orange-600 text-white h-10 w-25 rounded font-medium">
//             Register
//           </button>
//           </form>
//       </div>
//     {/* </div> */}
//         {/* </div> */}

//     </>

//   );
// }

// export default RegisterForm;







// import React, { useState } from "react";

// function RegisterForm() {

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [phone, setPhone] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const userData = {
//       name,
//       email,
//       password,
//       phone
//     };

//     console.log("User Data:", userData);

//     alert("Registration Successful");
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Register Form</h2>

//       <form onSubmit={handleSubmit}>

//         <div>
//           <label>Name</label><br />
//           <input
//             type="text"
//             placeholder="Enter your name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </div>

//         <br />

//         <div>
//           <label>Email</label><br />
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>

//         <br />

//         <div>
//           <label>Password</label><br />
//           <input
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>

//         <br />

//         <div>
//           <label>Phone</label><br />
//           <input
//             type="number"
//             placeholder="Enter phone number"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//           />
//         </div>

//         <br />

//         <button type="submit">Register</button>

//       </form>
//     </div>
//   );
// }

// export default RegisterForm;


// import React ,{ useState} from 'react'


// export default contactForm = () =>{
//     const [name, setName ] = useState("");
//     const [email, setEmail ] = useState("");
//     const [password, setPassword ] = useState("");
//     const [phone, setPhone] = useState("");
    
//     const handleSubmit = () =>{
        
//     }

//     return(
//         <>
//         <div>
//             <h1>Register Form</h1>
            
//             <form action="">
//                 <div>
//                     <label type="text">NAME</label>
//                     <input type="text" placeholder='Enter Your Name' value={name} onChange={(e)=>setName(e.target.value)} />
//                 </div>

//                 <div>
//                     <label type="text">Email</label>
//                     <input type="email" placeholder='Enter Your Email' value={email} onChange={(e)=>setEmail(e.target.value)} />
//                 </div>

//                 <div>
//                     <label type="text">PASSWORD</label>
//                     <input type="password" placeholder='Enter Your password' value={password} onChange={(e)=>setPassword(e.target.value)} />
//                 </div>

//                 <div>
//                     <label type="text">PHONE</label>
//                     <input type="number" placeholder='Enter Your phone Number' value={phone} onChange={(e)=>setPhone(e.target.value)} />
//                 </div>
//                 <button type='submit'>Submit</button>
//             </form>
            
//         </div>
//         </>
//     )


//}//

//input name display//
// const nameInput =()=>{
//     const [name, setName]=useState("");
//     const[age,setAge]=useState("");
//     const [phone,setPhone]=useState("");
//     const[email,setEmail]=useState("");
//     const [address,setAddress]=useState("");

//     return(
//         <>
//         <p>Enter your Name: {name} </p>
//         <input type="text" placeholder='Enter your Full Name' onChange={(e) =>setName(e.target.value)} />
//         <p>Enter your Age {age}</p>
//         <input type="text" placeholder='Enter your Age' onChange={(e)=>setAge(e.target.value)} />
//         <p>Enter your Phone Number: {phone} </p>
//         <input type="text" placeholder='Enter your Full Phone Number' onChange={(e) =>setPhone(e.target.value)} />
//         <p>Enter your Name: {email} </p>
//         <input type="text" placeholder='Enter your Full Email Address' onChange={(e) =>setEmail(e.target.value)} />
//         <p>Enter your Address: {address} </p>
//         <input type="text" placeholder='Enter your Full Address' onChange={(e) =>setAddress(e.target.value)} />

//         </>

//     )
// }

// export default nameInput;

//count increasing and decressing//
// const Hooks =() => {
//     const [count,setCount] = useState(0);
//     const [date,setDate] = useState(0);


// const handleChange= ()=>{
//     setCount( (counts)=> counts-3);
// };
// const handleChang= ()=>{
// setDate( (counts)=> counts+2);
// };
// return(
//     <>
// <h1> this is {count}th count</h1>
// <h1> this is {date}</h1>

// <button onClick={handleChang}> click</button>
// <button onClick={handleChange}> click here</button>
// </>
// )}
// export default Hooks;

// const Hooks =() =>{
//     const [car, setCar] = useState({
//         brand:"Ford",
//         model:"Mustage",
//         year:"1991",
//         color:"Red"
//     });
//     const updateColor =() =>{
//         setCar(previousState =>{
//             return{ ...previousState, color:"blue"}
//         });
//     }

// return(
//     <>
//     <h1>my{ car.brand }</h1>
//     <p>It is a {car.color} {car.model} from {car.year}</p>
//     <button type='button' onClick={updateColor}>Blue</button>
//     </>
// )
// }

// export default Hooks

// multiple const
// const Hooks = () => {
//     const [color, setColor] = useState("red");
//     const [brand , setBrand] = useState("Ford");
//     const [model , setModel] = useState("Mustang");
//     const [year, setYear] = useState("1991");

//     return(
//         <>
//         <h1 className='text-4xl font-bold flex justify-center'>My {brand} </h1>
//         <p>It is a { color } {model} from {year}</p>
//         </>
//     )

// }
// export default Hooks




//update details//
// const Hooks = () => {
//     const [color,setColor] = useState("red");

//   return (
    // <>    
    // {/* <h1>My favourite color is {color}!</h1>
    // <button className='bg-amber-300'  onClick={() => setColor("blue")}> Blue </button>
    // <button className='bg-red-500' onClick={() => setColor("red")}> Red</button>
    // <button className='bg-pink-600' onClick={() => setColor("pink")}>Pink</button>
    // <button className='bg-green-500' onClick={() => setColor("green")}>Green</button> */}
    //</>//
//   )
// }

//this is page is called in shop//