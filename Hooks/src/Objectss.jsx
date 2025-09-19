import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// const data = [
//   {name:"ajay", age:24},
//   {name:"abhay", age:21},
//   {name:"ankit", age:20}
// ]
// console.log(data[1].age)
// let dataL = data.length
// let age1 = data[0].age
// let age2 = data[1].age
// let age3 = data[2].age
// let avg = (age1+age2+age3)/3
// data.map((ab)=>{
//   console.log(ab[1])
// })

const Objectss = () => {
  const [users, setUsers] = useState([{ name: "", age: "" }]);

  const handleChange = (e) => {
    setUsers((prev)=>({ ...prev, [e.target.name]: e.target.value }));
  };

  // const userData = []
  const [userData, setUserData] = useState([]);


  const handleSubmit = () => {
    if(users.name && users.age){
    setUserData([...userData, users]); 
    setUsers({ name: "", age: "" }); 
    toast.success("User Add ho gya!");}
    else{
      toast.error("Pahle input Field Ko kro bhai !");
    }
  };
  // const handleSubmit = () => {
  //   // userData.push(users)
  //   setUsers(users)
  // }

  const handleDelete = (index) => {
    const updatedData = userData.filter((_, i) => i !== index);
    setUserData(updatedData);
    toast.success("User Delete ho gya !");
  }


  return (
    <div style={{ display: "grid" }}>
      <h3>Insert data </h3>
      <input
        type="text"
        value={users.name}
        name="name"
        onChange={handleChange}
        placeholder="Enter Name"
      />
      <br />
      <input
        type="text"
        value={users.age}
        name="age"
        onChange={handleChange}
        placeholder="Enter age"
      />
      <br />
      <br />
      <button onClick={handleSubmit}>Save Data</button>
      {/* {userData.map((a, index)=>{
        return <>
        <h1>{a.name}</h1>
        </>
      })} */} 
      <h3>Data Get </h3>
      <table border={1} width={600}>
        <thead>
          <tr>
            <th>Sr. No.</th>
            <th>Name</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        {userData.map((a, index) => (
            <tbody>
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{a.name}</td>
                <td>{a.age}</td>
                <td><button onClick={()=> handleDelete(index)}>❌</button></td>
              </tr>
            </tbody>
        
        ))}
      </table>
      {/* <h3>Total data is : {dataL} </h3>
     <h3>Avarage of age : {avg} </h3> */}
     <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default Objectss;
