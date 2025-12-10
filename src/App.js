import './App.css';
import  {BrowserRouter, Routes, Route} from 'react-router-dom'
import NavBar from './components/NavBar';
import Home from './components/Home';
import AddUser from './components/AddUser';
import ViewUser from './components/ViewUser';


function App() {
  return (
    //creating roots element for achieve routing 
    <BrowserRouter>
      <div>
        {/* adding nav bar globally */}
        <NavBar></NavBar>

        <Routes>
            {/* adding home component by default  */}
            <Route path='/' element={<Home />}></Route>

            <Route path='/addUser' element={<AddUser></AddUser>}></Route>
            <Route path='/ViewUser/:id' element={<ViewUser />}></Route>


        </Routes>




      </div>
    
    
    
    
    </BrowserRouter>
   
  );
}

export default App;
