(async ()=>{
  try{
    const loginRes = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ email: 'admin@valorlift.com', password: 'password' })
    });
    const loginJson = await loginRes.json();
    const token = loginJson.data.token;

    const clientsRes = await fetch('http://localhost:8080/api/clients?page=0&size=20', { headers: { Authorization: `Bearer ${token}` } });
    const clientsJson = await clientsRes.json();

    const kpiRes = await fetch('http://localhost:8080/api/dashboard/kpi', { headers: { Authorization: `Bearer ${token}` } });
    const kpiJson = await kpiRes.json();

    console.log(JSON.stringify({ login: loginJson, clients: clientsJson, kpi: kpiJson }, null, 2));
  } catch(err){
    console.error('ERR', err);
    process.exit(1);
  }
})();
