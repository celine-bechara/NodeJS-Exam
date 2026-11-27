const express = require('express');
const path = require('path');
const db = require('./db');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));
function getWorkshop(id) {
    return db.prepare(`SELECT w.id,w.title,w.room,w.capacity,
        w.capacity-COUNT(b.id) AS available FROM workshops w
        LEFT JOIN bookings b ON b.workshop_id=w.id
        WHERE w.id=? GROUP BY w.id`).get(id);
}
app.get('/api/workshops',(req,res)=>{
    res.status(200).json(db.prepare('SELECT id,title FROM workshops ORDER BY id').all());
});
app.get('/api/workshops/:id',(req,res)=>{
    const workshop=getWorkshop(req.params.id);
    if(!workshop) return res.status(404).json({error:'Workshop not found'});
    res.status(200).json(workshop);
});
// Admin page (local demo, no authentication).
app.get('/admin',(req,res)=>res.sendFile(path.join(__dirname,'public','admin.html')));
app.get('/api/workshops/:id/bookings',(req,res)=>{
    const workshop=getWorkshop(req.params.id);
    if(!workshop) return res.status(404).json({error:'Workshop not found'});
    const bookings=db.prepare('SELECT id AS reference, student_name FROM bookings WHERE workshop_id=? ORDER BY id').all(workshop.id);
    res.set('Cache-Control','no-store');
    res.status(200).json({workshop_id:workshop.id,total_bookings:bookings.length,available:workshop.capacity-bookings.length,bookings});
});
app.post('/api/workshops/:id/bookings',(req,res)=>{
    const id=req.params.id;
    const name=req.body?.name;
    if(typeof name!=='string'||!name.trim()) return res.status(400).json({error:'Please enter a valid student name'});
    let started=false;
    try {
        db.exec('BEGIN IMMEDIATE');
        started=true;
        const workshop=getWorkshop(id);
        if(!workshop||workshop.available<=0){
            db.exec('ROLLBACK'); started=false;
            return res.status(workshop?409:404).json({error:workshop?'Workshop is full':'Workshop not found'});
        }
        const result=db.prepare('INSERT INTO bookings(student_name,workshop_id) VALUES (?,?)').run(name.trim(),id);
        const updated=getWorkshop(id);
        db.exec('COMMIT'); started=false;
        res.status(201).json({reference:Number(result.lastInsertRowid),message:'Booking successful',available:updated.available});
    } catch(error){
        if(started) db.exec('ROLLBACK');
        console.error(error);
        res.status(500).json({error:'Internal server error'});
    }
});
app.use((err,req,res,next)=>{
    if(err.type==='entity.parse.failed') return res.status(400).json({error:'Invalid JSON'});
    console.error(err);
    res.status(500).json({error:'Internal server error'});
});
app.listen(3000,()=>console.log('http://localhost:3000'));
