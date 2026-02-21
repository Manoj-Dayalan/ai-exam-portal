import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Dashboard(){
  const [items, setItems] = useState([])
  useEffect(()=>{ api.get('/dashboard').then(r=>setItems(r.data.items)).catch(()=>{}) },[])
  return (
    <div>
      <h1>Dashboard</h1>
      <ul>
        {items.map(it => <li key={it.score_id}>Session {it.session_id}: band {it.band} (score {it.section_score})</li>)}
      </ul>
    </div>
  )
}
