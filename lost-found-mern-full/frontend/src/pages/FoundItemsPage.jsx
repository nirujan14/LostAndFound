import React, { useState, useEffect } from 'react'
import API from '../utils/api'
import ItemCard from '../components/ItemCard'

export default function FoundItemsPage(){
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ productName:'', foundLocation:'', fineAmount:0 })
  const [file, setFile] = useState(null)

  const fetchItems = async ()=>{ const res = await API.get('/found'); setItems(res.data); }
  useEffect(()=>{ fetchItems() }, [])

  const submit = async (e) =>{
    e.preventDefault();
    const data = new FormData();
    data.append('productName', form.productName);
    data.append('foundLocation', form.foundLocation);
    data.append('fineAmount', form.fineAmount);
    if (file) data.append('image', file);
    await API.post('/found', data);
    setForm({ productName:'', foundLocation:'', fineAmount:0 }); setFile(null); fetchItems();
  }

  const del = async (id) => { await API.delete(`/found/${id}`); fetchItems(); }

  return (
    <div style={{maxWidth:900, margin:'1rem auto'}}>
      <h2>Found Items</h2>

      {user?.role === 'admin' && (
        <form onSubmit={submit} style={{marginBottom:20}}>
          <input value={form.productName} onChange={e=>setForm({...form, productName:e.target.value})} placeholder="Product name" required />
          <input value={form.foundLocation} onChange={e=>setForm({...form, foundLocation:e.target.value})} placeholder="Found location" required />
          <input value={form.fineAmount} onChange={e=>setForm({...form, fineAmount:e.target.value})} placeholder="Fine amount" />
          <input type="file" onChange={e=>setFile(e.target.files[0])} />
          <button type="submit">Create Found Item</button>
        </form>
      )}

      {items.map(i=> (
        <ItemCard key={i._id} item={i} type="found" onDelete={user?.role === 'admin' ? del : null} />
      ))}
    </div>
  )
}
