import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const API ="http://localhost:4000";

function App() {
  const [people,setPeople] =useState([]);
  const [form,setForm] = useState({name:"",age:"",email:"",dept:"",phone:"",add:"",year:""});
  //Form Edit
  const [editId,setEditId] = useState(null);
  const [editForm,setEditForm] = useState({name:"",age:"",email:"",dept:"",phone:"",add:"",year:""});
  //Read User
  async function load() {
    const res = await axios.get(`${API}/`); //request sent
    setPeople(res.data); //response recieved0
  }
  useEffect(() => {load()},[])
  //create user
  async function addPerson(e) {
    e.preventDefault();
    if(!form.name || !form.age ||!form.email||!form.dept||!form.phone||!form.add||!form.year) return alert("Enter Name & Age");

    const res = await axios.post(`${API}/`,{
      name: form.name,
      age: Number(form.age),
      email:form.email,
      dept:form.dept,
      phone:Number(form.phone),
      add:form.add,
      year:Number(form.year)
    });
    setPeople([...people,res.data]);
    setForm({name:"",age:"",email:"",dept:"",phone:"",add:"",year:""});
  }
  //Edit user
  function startEdit(p){
    setEditId(p._id);
    setEditForm({name:p.name ,age:Number(p.age),email:p.email,dept:p.dept,phone:Number(p.phone),add:p.add,year:Number(p.year)});
  }

  function cancelEdit(){
    setEditId(null);
  }
  //save Edit Update
  async function saveEdit(id) {
    if(!editForm.name || !editForm.age ||!editForm.email ||!editForm.dept||!editForm.phone||!editForm.add||!editForm.year)
      return alert("Enter name and age");
    const res = await axios.put(`${API}/${id}`,{
      name:editForm.name,
      age:Number(editForm.age),
      email:editForm.email,
      dept:editForm.dept,
      phone:Number(editForm.phone),
      add:editForm.add,
      year:Number(editForm.year)
    });
    setPeople(people.map(p => (p._id === id? res.data: p)))
    setEditId(null);
  }

  async function remove(id) {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(p=>p._id!==id));
  }


  return (
    <div className="container mt-5">
     <div className='row justify-content-center'>
        <div className='col-md-6'>
          <h2 className='text-center mb-4'>BIT Students - Add Student </h2>
        <hr/>
        <form onSubmit={addPerson}>
            <input type='text' className='form-control mb-3' placeholder='Enter Name' value={form.name} onChange={(e) =>setForm({...form,name:e.target.value})}required/>
            <input type='number' className='form-control mb-3' placeholder='Enter Age' value={form.age} onChange={(e) =>setForm({...form,age:e.target.value})} required/>
            <input type='email' className='form-control mb-3' placeholder='Enter Email' value={form.email} onChange={(e) =>setForm({...form,email:e.target.value})} required/>
            <input type='text' className='form-control mb-3' placeholder='Enter Department' value={form.dept} onChange={(e) =>setForm({...form,dept:e.target.value})} required/>
            <input type='number' className='form-control mb-3' placeholder='Enter Phone' value={form.phone} onChange={(e) =>setForm({...form,phone:e.target.value})} required/>
            <input type='text' className='form-control mb-3' placeholder='Enter Address' value={form.add} onChange={(e) =>setForm({...form,add:e.target.value})} required/>
            <input type='number' className='form-control mb-3' placeholder='Enter Year' value={form.year} onChange={(e) =>setForm({...form,year:e.target.value})} required/>
            <button className='btn btn-primary w-100'>Create</button>
        </form>
        </div>
     </div>
     {/* Row for list users */}
     <div className='row mt-5'>
      <div className='col'>
        <h3 className='mb-3'>Students List</h3>
        {people.length ===0?(
          <p>No students found.</p>
        ):(
          <table className='table table-bordered table-striped'>
            <thead className='table-dark'>
              <tr>
                <th> Name</th>
                <th>Age</th>
                <th>Email</th>
                <th>Department</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Year</th>
                <th style={{width:"200px"}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {people.map(p =>(
                <tr key={p._id}>
                  {editId === p._id?(
                    <>
                    <td>
                      <input type='text' className='form-control' value={editForm.name} onChange={e => setEditForm({...editForm,name:e.target.value})}/>
                    </td>
                    <td>
                      <input type='number' className='form-control' value={editForm.age} onChange={e => setEditForm({...editForm,age:e.target.value})}/>
                    </td>
                    <td>
                      <input type='email' className='form-control' value={editForm.email} onChange={e => setEditForm({...editForm,email:e.target.value})}/>
                    </td>
                    <td>
                      <input type='text' className='form-control' value={editForm.dept} onChange={e => setEditForm({...editForm,dept:e.target.value})}/>
                    </td>
                    <td>
                      <input type='number' className='form-control' value={editForm.phone} onChange={e => setEditForm({...editForm,phone:e.target.value})}/>
                    </td>
                    <td>
                      <input type='text' className='form-control' value={editForm.add} onChange={e => setEditForm({...editForm,add:e.target.value})}/>
                    </td>
                    <td>
                      <input type='number' className='form-control' value={editForm.year} onChange={e => setEditForm({...editForm,year:e.target.value})}/>
                    </td>
                    <td>
                      <button className='btn btn-success' onClick={() => saveEdit(p._id)}>save</button>
                      <button className='btn btn-primary'onClick={cancelEdit}>cancel</button>
                    </td>
                    </>
                  ):(
                    <>
                     <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.email}</td>
                  <td>{p.dept}</td>
                  <td>{p.phone}</td>
                  <td>{p.add}</td>
                  <td>{p.year}</td>
                  <td>
                    
                    <button className='btn btn-warning' onClick={()=>startEdit(p)}>Edit</button>
                    <button className='btn btn-danger' onClick={() =>remove(p._id)}>Delete</button>
                  </td>
                    </>
                  )}
                </tr>
              )
              )}
            </tbody>
          </table>
        )}
      </div>
     </div>
    </div>
  );
}

export default App;
