try {
  $body = @{ email='admin@valorlift.com'; password='password' } | ConvertTo-Json
  $login = Invoke-RestMethod -Uri 'http://localhost:8080/api/auth/login' -Method Post -ContentType 'application/json' -Body $body
  $token = $login.token
  $clients = Invoke-RestMethod -Uri 'http://localhost:8080/api/clients?page=0&size=20' -Headers @{ Authorization = "Bearer $token" }
  $kpi = Invoke-RestMethod -Uri 'http://localhost:8080/api/dashboard/kpi' -Headers @{ Authorization = "Bearer $token" }
  $result = @{ login = $login; clients = $clients; kpi = $kpi }
  $result | ConvertTo-Json -Depth 6
} catch {
  Write-Output "ERROR:"
  Write-Output $_.Exception.Message
  exit 1
}
