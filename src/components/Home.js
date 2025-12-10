
import { useEffect, useState } from 'react';
import '../components/css/Home.css'
import { useNavigate } from 'react-router-dom';


export default function Home(){

    const navigate = useNavigate();
    const [emps, setEmps] = useState([]);
    
        useEffect(()=>{
            getData();
            console.log(emps); 
        },[]);
    
        function getData(){
            fetch("http://localhost:9876/getAll")
            .then(resp => resp.json())
            .then(data => {
                setEmps(data);
                console.log(data);
            })
            .catch(err=>console.log(err)
            )
  
        }

        const deleteEmp = (id) =>{
            console.log(id);
            fetch(`http://localhost:9876/delete/${id}` , {
                method : "DELETE"
            })
            .then(()=>{
                setEmps(prop => prop.filter(emp => emp.id !== id))
            })
        }

        

    return(
<div id='table-div'>
<table class="styled-table">
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Addrress</th>
      <th>Department</th>
      <th>Salary</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>

    {
        emps.map((emp, index) =>(
            <tr key={index}
            onClick={ ()=> {navigate(`/ViewUser/${emp.id}`)}}
            >
                <td>{index +1}</td>
                <td>{emp.name}</td>
                <td>{emp.addr}</td>
                <td>{emp.department}</td>
                <td>{emp.salary}</td>
                <td><button style={{border:"none"}} onClick={(e)=>{
                    e.stopPropagation()
                    if(window.confirm("do u want to delete this emp")){
                        {deleteEmp(emp.id)}}}
                    }><span class="status inactive">Delete</span></button></td>
                
            </tr>
        ))
    }
    

  
  </tbody>
</table>

</div>

    )
}