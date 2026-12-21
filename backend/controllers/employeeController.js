const db=require('../config/db');
const {validateEmployee}=require('../utils/validation');
const validId = id => /^\d+$/.test(String(id)) && Number(id) > 0;
const selectSql="SELECT id,name,department,`role` AS role,salary,DATE_FORMAT(join_date,'%Y-%m-%d') AS join_date,created_at,updated_at FROM employees";
exports.list=async(req,res,next)=>{try{
 const {search='',department=''}=req.query;
 const allowed=['name','department','role','salary','join_date','created_at'];
 const sort=allowed.includes(req.query.sortBy)?req.query.sortBy:'id';
 const order=String(req.query.order).toLowerCase()==='desc'?'DESC':'ASC';
 const clauses=[],params=[];
 if(String(search).trim()){clauses.push('(name LIKE ? OR department LIKE ? OR `role` LIKE ?)');const q=`%${String(search).trim()}%`;params.push(q,q,q);}
 if(String(department).trim()){clauses.push('department=?');params.push(String(department).trim());}
 const [rows]=await db.execute(`${selectSql} ${clauses.length?'WHERE '+clauses.join(' AND '):''} ORDER BY \`${sort}\` ${order}`,params);
 res.json({data:rows});
}catch(e){next(e)}};
exports.get=async(req,res,next)=>{try{
 if(!validId(req.params.id))return res.status(400).json({message:'Invalid employee ID.'});
 const [rows]=await db.execute(`${selectSql} WHERE id=?`,[Number(req.params.id)]);
 if(!rows.length)return res.status(404).json({message:'Employee not found.'});
 res.json({data:rows[0]});
}catch(e){next(e)}};
exports.create=async(req,res,next)=>{try{
 const {errors,value}=validateEmployee(req.body);if(Object.keys(errors).length)return res.status(400).json({message:'Please correct the highlighted fields.',errors});
 const [r]=await db.execute('INSERT INTO employees(name,department,`role`,salary,join_date) VALUES(?,?,?,?,?)',[value.name,value.department,value.role,value.salary,value.join_date]);
 const [rows]=await db.execute(`${selectSql} WHERE id=?`,[r.insertId]);
 res.status(201).json({message:'Employee created successfully.',data:rows[0]});
}catch(e){next(e)}};
exports.update=async(req,res,next)=>{try{
 if(!validId(req.params.id))return res.status(400).json({message:'Invalid employee ID.'});
 const {errors,value}=validateEmployee(req.body);if(Object.keys(errors).length)return res.status(400).json({message:'Please correct the highlighted fields.',errors});
 const [r]=await db.execute('UPDATE employees SET name=?,department=?,`role`=?,salary=?,join_date=? WHERE id=?',[value.name,value.department,value.role,value.salary,value.join_date,Number(req.params.id)]);
 if(!r.affectedRows)return res.status(404).json({message:'Employee not found.'});
 const [rows]=await db.execute(`${selectSql} WHERE id=?`,[Number(req.params.id)]);
 res.json({message:'Employee updated successfully.',data:rows[0]});
}catch(e){next(e)}};
exports.remove=async(req,res,next)=>{try{
 if(!validId(req.params.id))return res.status(400).json({message:'Invalid employee ID.'});
 const [r]=await db.execute('DELETE FROM employees WHERE id=?',[Number(req.params.id)]);
 if(!r.affectedRows)return res.status(404).json({message:'Employee not found.'});
 res.json({message:'Employee deleted successfully.'});
}catch(e){next(e)}};
