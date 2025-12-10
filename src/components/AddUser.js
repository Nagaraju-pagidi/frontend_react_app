import { useState } from "react";
import "../components/css/AddUser.css"
import { useNavigate } from "react-router-dom";

export default function AddUser(){
    //creating navigate
    const navigate = useNavigate();

    //creating variables 
    const[name, setName] = useState("");
    const[addr, setAddr] = useState("");
    const[department, setDepartment] = useState("");
    const[salary, setSalary] = useState("");

    //create an object to send backend API
    const emp = {
        name: name,
        department:department,
        addr:addr,
        salary:salary
    }


    const saveUser = (e)=>{
        e.preventDefault();
        fetch("http://localhost:9876/save", {
            method:"POST",
            headers:{ "Content-Type" : "application/json"},
            body: JSON.stringify(emp)
        } ).then(()=> navigate("/") )
    }


    return(

        <div class="form-container">
  <h2>User Registration</h2>

  <form onSubmit={saveUser}>
    <div class="form-group">
      <label>Full Name</label>
      <input type="text" 
            placeholder="Enter full name" 
            required 
            onChange={(e) => setName(e.target.value)}
            />
    </div>

    <div class="form-group">
      <label>Addrress</label>
      <input type="text" 
            placeholder="Enter ur address" 
            required 
             onChange={(e) => setAddr(e.target.value)}
            />
    </div>

    <div class="form-group">
      <label>Department</label>
      <input type="text" 
            placeholder="Enter department" 
            required 
             onChange={(e) => setDepartment(e.target.value)}
            />
    </div>


     <div class="form-group">
      <label>Salary</label>
      <input type="number" 
            placeholder="Enter Salary" 
            required 
             onChange={(e) => setSalary(e.target.value)}
            />
    </div>

    
    

    

    <button type="submit" class="btn-submit">Submit</button>
  </form>
</div>

    );
}