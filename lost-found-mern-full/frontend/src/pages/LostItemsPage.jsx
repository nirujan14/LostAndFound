import React, { useState, useEffect } from 'react'
import API from '../utils/api'
import ItemCard from '../components/ItemCard'

export default function LostItemsPage(){
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ productName:'', description:'' })
  const [file, setFile] = useState(null)

  const fetchItems = async ()=>{
    const res = await API.get('/lost');
    setItems(res.data)
  }
  useEffect(()=>{ fetchItems() }, [])

  const submit = async (e) =>{
    e.preventDefault();
    const data = new FormData();
    data.append('productName', form.productName);
    data.append('description', form.description);
    data.append('indexNumber', user.indexNumber);
    if (file) data.append('image', file);
    await API.post('/lost', data);
    setForm({ productName:'', description:'' }); setFile(null); fetchItems();
  }

  const del = async (id) => { await API.delete(`/lost/${id}`); fetchItems(); }

  return (
    <div style={{maxWidth:900, margin:'1rem auto'}}>
      <h2>Lost Items</h2>
      <form onSubmit={submit} style={{marginBottom:20}}>
        <input value={form.productName} onChange={e=>setForm({...form, productName:e.target.value})} placeholder="Product name" required />
        <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Description" />
        <input type="file" onChange={e=>setFile(e.target.files[0])} />
        <button type="submit">Post Lost Item</button>
      </form>

      {items.map(i=> (
        <ItemCard key={i._id} item={i} type="lost" onDelete={i.createdBy?._id === user?._id || user?.role === 'admin' ? del : null : null} />
      ))}
    </div>
  )
}
