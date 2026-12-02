import React, {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
function App(){const [products,setProducts]=useState([]);const [error,setError]=useState('');useEffect(()=>{fetch('http://localhost:3001/api/products').then(r=>{if(!r.ok)throw Error();return r.json()}).then(setProducts).catch(()=>setError('Перевірте запуск сервера та бази даних.'));},[]);return <main><small>STUDENT PROJECT · LOCAL DEMO</small><h1>Slaves of Stereotypes</h1><h2>Каталог</h2>{error&&<p>{error}</p>}<section>{products.map(p=><article key={p.id}><h3>{p.name}</h3><p>{p.price} грн</p></article>)}</section></main>};
createRoot(document.getElementById('root')).render(<App/>);
