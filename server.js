require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const Transaction = mongoose.model('Transaction', new mongoose.Schema({
  description: {type:String, required:true, trim:true, maxlength:120},
  amount: {type:Number, required:true, min:1, validate:Number.isSafeInteger},
  type: {type:String, enum:['income','expense'], required:true},
  category: {type:String, required:true, trim:true},
  date: {type:String, required:true, match:/^\d{4}-\d{2}-\d{2}$/}
}, {timestamps:true}));
const wrap = fn => (req,res,next) => Promise.resolve(fn(req,res)).catch(next);
const fields = b => ({description:b.description,amount:b.amount,type:b.type,category:b.category,date:b.date});
app.get('/', (_,res)=>res.json({message:'Victoria Finance API'}));
app.get('/transactions', wrap(async (_,res)=>res.json(await Transaction.find().sort({date:-1,createdAt:-1}))));
app.post('/transactions', wrap(async (req,res)=>res.status(201).json(await Transaction.create(fields(req.body)))));
app.put('/transactions/:id', wrap(async (req,res)=>{
 const item=await Transaction.findByIdAndUpdate(req.params.id,fields(req.body),{new:true,runValidators:true});
 if(!item)return res.status(404).json({error:'Registro não encontrado'}); res.json(item);
}));
app.delete('/transactions/:id', wrap(async (req,res)=>{
 const item=await Transaction.findByIdAndDelete(req.params.id); if(!item)return res.status(404).json({error:'Registro não encontrado'}); res.status(204).end();
}));
app.use((err,req,res,next)=>{console.error(err.message);res.status(['ValidationError','CastError'].includes(err.name)?400:500).json({error:['ValidationError','CastError'].includes(err.name)?'Dados inválidos':'Erro interno'});});
mongoose.connect(process.env.MONGODB_URI).then(()=>app.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('API pronta'))).catch(err=>{console.error('Falha no MongoDB:',err.message);process.exit(1);});
