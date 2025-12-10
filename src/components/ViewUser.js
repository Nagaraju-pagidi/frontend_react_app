import { useNavigate, useParams } from 'react-router-dom';
import '../components/css/viewUser.css';
import { useEffect, useState } from 'react';

export default function ViewUser(ids){
    //collect id from the params
    const {id} = useParams();
    //taking tavogate
    const navigate = useNavigate();

        //creating variables 
        const[name, setName] = useState("");
        const[addr, setAddr] = useState("");
        const[department, setDepartment] = useState("");
        const[salary, setSalary] = useState("");
        
    //executes the method when component is loaded
    useEffect(()=>{
        fetch(`http://localhost:9876/get/${id}`)
        .then(resp => resp.json())
        .then(data=>{
            setName(data.name);
            setAddr(data.addr);
            setDepartment(data.department);
            setSalary(data.salary);
        })
    },[id])





    return(

        <div class="view-container">
  <h2>User Details</h2>

  <div class="user-card">
    <div class="row">
      <span class="label">Full Name:</span>
      <span class="value">{name}</span>
    </div>

    <div class="row">
      <span class="label">Addrress:</span>
      <span class="value">{addr}</span>
    </div>

    <div class="row">
      <span class="label">Department :</span>
      <span class="value">{department}</span>
    </div>

    <div class="row">
      <span class="label">Salary :</span>
      <span class="value">{salary}</span>
    </div>

    

    

   
  </div>

  <button onClick={()=>{navigate("/")}} class="btn-back">Back</button>
</div>

    );
}