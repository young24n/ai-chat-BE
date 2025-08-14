const express = require('express')
const cors = require('cors')
const path = require('path')
const { MongoClient } = require('mongodb')
const dbConfig = require('./db-config');

const app = express()

let db
const url = dbConfig.url; // 테스트 환경 변수로 변환할지는 추후 결정
new MongoClient(url).connect().then((client)=>{
  console.log('DB연결성공')
  db = client.db('forum')
}).catch((err)=>{
  console.log(err)
})

app.use(cors())


app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// 리액트 앱 빌드 파일을 서빙
app.use(express.static(path.join(__dirname, 'build')));

app.listen(8080, () => {
    console.log('http://localhost:8080 is online')
})

app.get('/api/data', (req, res) => {
  res.json({ message: 'TEST DATA!!!' })
})

// 모든 요청을 리액트 앱으로 전달 (라우팅은 리액트에서 처리)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
}) 