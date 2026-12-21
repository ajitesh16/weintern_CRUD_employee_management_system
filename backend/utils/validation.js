function validateEmployee(body={}) {
 const errors={};
 const value={
  name:String(body.name??'').trim(),
  department:String(body.department??'').trim(),
  role:String(body.role??'').trim(),
  salary:Number(body.salary),
  join_date:String(body.join_date??'').trim()
 };
 if(!value.name||value.name.length>100) errors.name='Enter a name (maximum 100 characters).';
 if(!value.department||value.department.length>100) errors.department='Select or enter a department (maximum 100 characters).';
 if(!value.role||value.role.length>100) errors.role='Enter a role (maximum 100 characters).';
 if(body.salary===''||body.salary===null||body.salary===undefined||!Number.isFinite(value.salary)||value.salary<0||value.salary>9999999999.99) errors.salary='Enter a valid non-negative salary.';
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value.join_date)||Number.isNaN(Date.parse(value.join_date))) errors.join_date='Enter a valid joining date.';
 return {errors,value};
}
module.exports={validateEmployee};
