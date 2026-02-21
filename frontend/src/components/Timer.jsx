import React, { useEffect, useState } from 'react'

export default function Timer({ duration = 60 }){
  const [remaining, setRemaining] = useState(duration)
  useEffect(()=>{
    const t = setInterval(()=> setRemaining(r => Math.max(0, r-1)), 1000)
    return ()=> clearInterval(t)
  },[])
  const minutes = Math.floor(remaining/60)
  const seconds = remaining%60
  return <div>Time left: {minutes}:{seconds.toString().padStart(2,'0')}</div>
}
