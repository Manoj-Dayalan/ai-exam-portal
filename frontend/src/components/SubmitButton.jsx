import React, { useState } from 'react'
import api from '../services/api'

export default function SubmitButton({ payload }){
  const [loading, setLoading] = useState(false)
  async function handle(){
    setLoading(true)
    try{
      // This assumes sessionId is available in real app; placeholder
      await api.post('/sessions/1/submit', payload)
      alert('Submitted')
    }catch(e){
      alert('Submit failed')
    }finally{ setLoading(false) }
  }
  return <button onClick={handle} disabled={loading}>{loading? 'Submitting...':'Submit'}</button>
}
