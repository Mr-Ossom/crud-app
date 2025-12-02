import React, {useState} from 'react';
import {v4 as uuidv4} from 'uuid';
import ToDoForms from "./Components/ToDoForms";
import ToDoList from "./Components/ToDoList";

const App = () => {
  //creating the state to hold our data
const [user, setUser] = useState([
  {name: "David Ossom", email: "david@gamil.com", id:uuidv4()},
  {name: "Judith Ofoli", email: "judith@gmail.com", id: uuidv4()}
])

// "Create" in the CRUD operations
const addNewUser = (newUser) => {
  setUser([...user, newUser]);//the spread operator is used to copy the existing array elements and then the new user created is added to the end of the array
 
  
}
 console.log(user);
  return (
    <div className='flex space-x-1'>
      <ToDoForms addNewUser={addNewUser} />
      <ToDoList users={user} />
    </div>
  )
}

export default App
