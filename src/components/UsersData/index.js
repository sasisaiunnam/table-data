// import { useState, useEffect } from 'react';
// import './index.css';

// function App(){
//   const [users, setUsers] = useState([])
//   const [name, setName] = useState("");

//   const url = 'https://jsonplaceholder.typicode.com/users';

//   const getUsers = async () =>{
//     const response = await fetch(url)
//     const data = await response.json()
//     setUsers(data);
//   }

//   useEffect(()=>{
//     getUsers()
//   },[])

//   const addUser = async(id) =>{
//     const newId = users.length > 0 ? users[users.length -1].id + 1: 1;
//     const newUser = {
//       name : name,
//       id : newId
//     }
//     console.log(newUser);
//     const options = {
//       method : "POST",
//       headers : {
//         'Content-Type' : 'application/json'
//       },
//       body : JSON.stringify(newUser)
//     }
//     await fetch(`${url}/${id}`, options);
//     setUsers(prevState => [...prevState, newUser]);
//     setName("");
//   }

//   const updateUser = async(id)=>{
//     const newName = prompt("Enter the updated name:");
//     const options = {
//       method : "PUT",
//       headers : {
//         'Content-Type' : 'application/json',
//       },
//       body : JSON.stringify({name:newName})
//     }
//     await fetch(`${url}/${id}`, options)

//     const updatedList  = users.map(user=>
//       user.id === id ? {...user, name:newName} : user
//     )
//     setUsers(updatedList)
//   }

//   const deleteUser = async(id)=>{
//     const options = {
//       method : "DELETE"
//     }
//     await fetch(`${url}/${id}`,options)

//     const filterList = users.filter(user=>(
//       user.id !== id 
//     ))
//     setUsers(filterList)
//   }
//   return(
//     <div className="container">
//       <h1 className='heading'>React CRUD Table</h1>
//       <input type='text' 
//       onChange={(e)=>setName(e.target.value)}
//       value={name}
//       placeholder='Send Value'/>
//       <button type='button' className='add-btn' onClick={addUser}>Add User</button>
//       <table className='table'>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map(user=>(
//             <tr key={user.id}>
//             <td>{user.id}</td>
//             <td>{user.name}</td>
//             <td>
//               <button className='update-btn' onClick={()=>updateUser(user.id)}>Update</button>
//               <button className='delete-btn' onClick={()=>deleteUser(user.id)}>Delete</button>
//             </td>
//           </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }
// export default App
import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  // New state to track if we are editing and which user
  const [editId, setEditId] = useState(null);

  const url = 'https://jsonplaceholder.typicode.com/users';

  const getUsers = async () => {
    const response = await fetch(url);
    const data = await response.json();
    setUsers(data);
  };

  useEffect(() => {
    getUsers();
  }, []);

  // Combined Add and Save logic
  const handleSaveUser = async () => {
    if (!name.trim()) return alert("Please enter a name");

    if (editId) {
      // --- UPDATE LOGIC ---
      const options = {
        method: "PUT",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      };
      await fetch(`${url}/${editId}`, options);

      setUsers(users.map(u => u.id === editId ? { ...u, name: name } : u));
      setEditId(null); // Reset edit mode
    } else {
      // --- ADD LOGIC ---
      const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
      const newUser = { name, id: newId };
      
      await fetch(url, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      
      setUsers([...users, newUser]);
    }
    
    setName(""); // Clear input
  };

  // This function triggers when you click "Update" in the table
  const startEdit = (user) => {
    setEditId(user.id);
    setName(user.name); // Put the name into the input box
  };

  const deleteUser = async (id) => {
    await fetch(`${url}/${id}`, { method: "DELETE" });
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <div className="container">
      <h1 className='heading'>React CRUD Table</h1>
      
      <div className="input-group">
        <input 
          type='text' 
          onChange={(e) => setName(e.target.value)}
          value={name}
          placeholder='Enter Name'
        />
        <button 
          type='button' 
          className={editId ? 'save-btn' : 'add-btn'} 
          onClick={handleSaveUser}
        >
          {editId ? 'Save Changes' : 'Add User'}
        </button>
        {editId && <button onClick={() => {setEditId(null); setName("");}}>Cancel</button>}
      </div>
 
      <table className='table'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>
                <button className='update-btn' onClick={() => startEdit(user)}>Update</button>
                <button className='delete-btn' onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;