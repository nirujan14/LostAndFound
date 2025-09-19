import React from 'react'

export default function ItemCard({item, onEdit, onDelete, type}){
  return (
    <div style={{border:'1px solid #ddd', padding:12, marginBottom:8}}>
      <h4>{item.productName}</h4>
      {item.image && <img src={`http://localhost:5000/${item.image}`} alt="img" style={{maxWidth:200}}/>}
      {type === 'lost' ? <p>Index: {item.indexNumber}</p> : <p>Found At: {item.foundLocation}</p>}
      <p>{item.description}</p>
      <small>By: {item.createdBy?.username || 'N/A'}</small>
      <div>
        {onEdit && <button onClick={()=>onEdit(item)}>Edit</button>}
        {onDelete && <button onClick={()=>onDelete(item._id)}>Delete</button>}
      </div>
    </div>
  )
}
