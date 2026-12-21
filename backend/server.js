require('dotenv').config();
const express=require('express'),path=require('path'),cors=require('cors');
const db=require('./config/db'),routes=require('./routes/employeeRoutes');
const app=express(),PORT=Number(process.env.PORT||3000);
app.use(cors());app.use(express.json({limit:'1mb'}));
app.use('/api/employees',routes);
app.get('/api/health',async(req,res,next)=>{try{await db.query('SELECT 1');res.json({status:'ok',database:'connected'});}catch(e){next(e)}});
app.use(express.static(path.join(__dirname,'../frontend')));
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'../frontend/index.html')));
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:'Server/database error. Check the terminal and .env configuration.'});});
(async()=>{try{await db.query('SELECT 1');app.listen(PORT,()=>console.log(`MySQL connected. App running at http://localhost:${PORT}`));}
catch(e){console.error('MySQL connection failed. Check MySQL80 service and .env credentials.');console.error(e.message);process.exit(1);}})();
