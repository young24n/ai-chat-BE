require('dotenv').config()

const express = require('express')
const cors = require('cors')
const path = require('path')
const { MongoClient } = require('mongodb')
const app = express()

// 세션은 안쓰기로 결정 오히려 쓸때없이 복잡성을 높이는 듯 이미 key 있으니 다음으로

let db
const url = process.env.DB_URL
new MongoClient(url).connect().then((client)=>{
  console.log('DB연결성공')
  db = client.db('chatai')
}).catch((err)=>{
  console.log(err)
})

app.use(cors())


app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// 리액트 앱 빌드 파일을 서빙 (프로덕션용)
// app.use(express.static(path.join(__dirname, 'build')));

app.listen(8080, () => {
    console.log('http://localhost:8080 is online')
})

app.get('/api/data', (req, res) => {
  res.json([{
    id: 123,
    sender: 'user',
    content: 'HELLO! I\'M USER SENDER!'
   },{
    id: 1234,
    sender: 'bot',
    content: 'HELLO! I\'M BOT SENDER!'
   }])
})

// 모든 요청을 리액트 앱으로 전달 (라우팅은 리액트에서 처리)
// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, 'build', 'index.html'));
// }) 