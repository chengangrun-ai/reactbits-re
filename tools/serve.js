const http=require('http'),fs=require('fs'),path=require('path'),url=require('url');
const root=process.argv[2], port=+process.argv[3]||8899;
const mime={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.woff':'font/woff','.mp4':'video/mp4','.webm':'video/webm','.txt':'text/plain','.xml':'application/xml'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(url.parse(req.url).pathname);
  let f=path.join(root,p);
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory()) f=path.join(f,'index.html');
  if(!fs.existsSync(f)){ const alt=path.join(root,p+'.html'); if(fs.existsSync(alt)) f=alt; }
  if(!fs.existsSync(f)){ const alt=path.join(root,p,'index.html'); if(fs.existsSync(alt)) f=alt; }
  if(!fs.existsSync(f)){ res.writeHead(404,{'content-type':'text/plain'}); return res.end('404 '+p); }
  const ext=path.extname(f).toLowerCase();
  res.writeHead(200,{'content-type':mime[ext]||'application/octet-stream','cache-control':'no-store'});
  fs.createReadStream(f).pipe(res);
}).listen(port,()=>console.log('serving '+root+' on http://127.0.0.1:'+port));
