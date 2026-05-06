(async ()=>{
  try{
    const res = await fetch('http://localhost:8080/api/auth/login',{ 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@valorlift.com', password: 'password' })
    });
    const text = await res.text();
    console.log('STATUS', res.status);
    console.log(text);
  } catch(err){
    console.error('ERR', err);
    process.exit(1);
  }
})();
