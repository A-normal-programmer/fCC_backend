import http from 'http';
import fs from 'fs';
import { WebSocketServer } from 'ws';

const PORT = 3001;

const server = http.createServer((req,res)=>{
    res.writeHead(200,{"Content-Type": "text/html"})
    res.end()
})

// fs.readFile("./public/index.html",(err,data)=>{
//         if (err){throw err}
//         console.log(data)
//     })
 
const wss = new WebSocketServer({ server })
wss.on("connection", (ws,req)=>{
    const username = new URL(req.url, "http://localhost").searchParams.get("username")
    
    wss.clients.forEach((wsc)=>{
    wsc.send(JSON.stringify({ 
        "type": "system", 
        "text": `${username} joined` 
    }))

    })

ws.on("message",(data)=>{
    let d = JSON.parse(data)
    wss.clients.forEach((wsc)=>{
    wsc.send(JSON.stringify({
        "type": 'chat',
        "username":d.username,
        "text": d.text
        }))
    })
})

ws.on("close", ()=>{
    wss.clients.forEach((wsc)=>{
        wsc.send(JSON.stringify({
            type: 'system',
            text:`${username} left`
        }))
    })
})

})



server.listen(PORT,()=>{
    console.log(`Server is listening in port ${PORT}`)
})