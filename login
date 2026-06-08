curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{"username":"charlie","password":"password789"}'

{
  "message": "Login successful",
  "token": "<JWT_TOKEN>"
}
