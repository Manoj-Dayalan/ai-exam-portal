import React, { useState } from 'react'
import Timer from '../components/Timer'
import SubmitButton from '../components/SubmitButton'

export default function ExamPage(){
  const [answer, setAnswer] = useState('')
  return (
    <div>
      <h1>Exam</h1>
      <Timer duration={30*60} />
      <textarea value={answer} onChange={e => setAnswer(e.target.value)} style={{width:'100%',height:200}} />
      <SubmitButton payload={{ answer_text: answer }} />
    </div>
  )
}
