import React, { useState, useEffect } from 'react'
import axios from 'axios'

export default function App(){
  const [apps, setApps] = useState([])
  const [form, setForm] = useState({company:'', role:'', stage:'applied', next_action:''})
  const load = async () => { const {data} = await axios.get('http://localhost:8000/apps'); setApps(data) }
  useEffect(()=>{ load() },[])
  const submit = async e => {
    e.preventDefault()
    await axios.post('http://localhost:8000/apps', form)
    setForm({company:'', role:'', stage:'applied', next_action:''})
    load()
  }
  return (<div style={{maxWidth:800, margin:'2rem auto', fontFamily:'sans-serif'}}>
    <h1>Interview Tracker</h1>
    <form onSubmit={submit} style={{display:'grid', gap:8, gridTemplateColumns:'1fr 1fr 1fr 1fr auto'}}>
      <input placeholder="Company" value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/>
      <input placeholder="Role" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}/>
      <select value={form.stage} onChange={e=>setForm({...form,stage:e.target.value})}>
        <option>applied</option><option>recruiter</option><option>phone</option><option>onsite</option><option>offer</option>
      </select>
      <input placeholder="Next action" value={form.next_action} onChange={e=>setForm({...form,next_action:e.target.value})}/>
      <button>Add</button>
    </form>
    <ul>{apps.map(a=>(<li key={a.id}><b>{a.company}</b> — {a.role} — {a.stage} — {a.next_action}</li>))}</ul>
  </div>)
}
