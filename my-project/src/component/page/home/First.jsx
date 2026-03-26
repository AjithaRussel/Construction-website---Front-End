// import React, { useState } from "react";
// import Second from "./Second";

// const First = () => {
//   const [user, setUser] = useState("lin");
//   const bgcolor = "text-2xl bg-red-500 p-5 text-center";
//   return (
//     <>
//       <div>
//         <h1> {user} </h1>
//         <p>{`heloo hii ${user}`}</p>
//         {/* <p className={`${bgcolor} `}> hiiiiiiiiiiiiiiiiii</p> */}
//         First
//       </div>
//       <Second user= {user} />
//     </>
//   );
// };

// export default First;


// import { useState } from 'react';
// // import { createRoot } from 'react-dom/client';

// function Component1() {
//   const [user, setUser] = useState("Linus");

//   return (
//     <>
//       <h1>{`Hello ${user}!`}</h1>
//       <Component2 user={user} />
//     </>
//   );
// }

// function Component2({ user }) {
//   return (
//     <>
//       <h1>Component 2</h1>
//       <Component3 user={user} />
//     </>
//   );
// }

// function Component3({ user }) {
//   return (
//     <>
//       <h1>Component 3</h1>
//       <h2>{`Hello ${user} again!`}</h2>
//     </>
//   );
// }

// export default Component1;

// //useRef concept like search button
// adding background color fron inner components. 
// in this program is use to foucus the particular 
// search place or filling box//

// import React , {useRef} from 'react'

// const FocusRef = () => {
//   const inputRef = useRef(null);

//   const handleClick =() =>{
//     inputRef.current.focus();
//     inputRef.current.style.backgroundColor='gray';
//   }

//   return (
//     <div>
//       <input type="text"/>
//       <button onClick={handleClick}>click </button>
//     </div>
//   )
// }

// export default FocusRef



//in this program ->clock one button the number were
//  changed and at the same time the device screen is 
// also changed , you can see the out put in console //

// import React ,{ useEffect ,useState} from 'react';


// const UsingState = () => {
//   let [number, setNumber] = useState(0);

//   useEffect(() =>{
//     console.log("UseState Component Rendered");
//   }
//   );

//   function handleClick (){
//     setNumber((number) = number + 1);
//   }
//   return (
//     <div>
//       <button className='bg-orange-700' onClick={handleClick}> useState <span>{number}</span></button>
//     </div>
//   )
// }

// export default UsingState

//focus box//
// import React , {useRef} from 'react'

// const FocusRef = () => {
//   const inputRef =useRef(null);

//   const handleClick = () =>{
//     inputRef.current.focus();
//   };
//   return (
//     <div>
//       <input type="text" ref={inputRef} />
//       <button onClick={handleClick}>click</button>
//     </div>
//   )
// }

// export default FocusRef



// it does not render multiple time , 
// the dom tree only read the updated 
// part so it not rendered every time//

// import {useEffect , useRef} from 'react'

// const UsingRef = () => {
//   const countRef =useRef(0);
//   const spanRef =useRef(null);

//   const handleClick = () =>{
//     countRef.current++;
//     spanRef.current.innerText=countRef.current;
//   }
//   useEffect(() =>{
//     console.log("useRef component Rendered")
//   })
//   return (
//     <div>
//       <button onClick={handleClick}>
//         userefm <span ref={spanRef}>0</span>
//         </button>
//     </div>
//   )
// }

// export default UsingRef


// import React, { useRef } from 'react'

// const UsingRef = () => {
//   const countRef = useRef(0);

  
//   return (
//     <div>First</div>
//   )
// }

// export default First 




