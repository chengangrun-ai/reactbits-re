const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5qdHNreGprYXVnZ2Vkd3dmY29zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5NzAyOTEsImV4cCI6MjA3ODU0NjI5MX0.j9rIuldOPGt-TcK_hZFUR6U6bSO_FhjhL8fRe5COg-M';
const payload = JSON.parse(Buffer.from(key.split('.')[1], 'base64url').toString('utf8'));
console.log(JSON.stringify(payload, null, 2));
