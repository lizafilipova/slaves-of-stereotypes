import express from 'express';
import cors from 'cors';
import pg from 'pg';
const app=express();const pool=new pg.Pool();
app.use(cors({origin:'http://localhost:5173'}));
app.get('/api/products',async(req,res)=>{try{const {rows}=await pool.query('SELECT id,name,price FROM products ORDER BY id');res.json(rows)}catch(e){res.status(503).json({error:'Database unavailable'})}});
app.listen(Number(process.env.PORT||3001),'127.0.0.1',()=>console.log('API ready on localhost'));
