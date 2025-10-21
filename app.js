const express = require ('express');
const app = express();
const conn = require ('./conn.js');

app.use(express.static('public'));
app.set("view engine", "ejs");
app.use(express.urlencoded({extended : true}));

app.get('/about', (req,res)=>{
    res.render('about');
});
app.get('/', (req,res)=>{
    res.render('index');
});

app.get("/student",(req,res)=>{
    const getdata = "SELECT * FROM student_info";
    conn.query(getdata, (err,mydata)=>{
        if(err) throw err;
           res.render("student", {
        title: "Student Profiling",
        students: mydata
     });
    })
});

app.get("/delete/:id", (req,res)=>{
    const stud_id = req.params.id;

    const del = `DELETE FROM student_info WHERE 
    stud_id = "${stud_id}"`;
    conn.query(del,(err)=>{
        if(err) throw err;
        console.log('Data deleted successfully!');
        res.redirect('/student');
        })
}); 

app.post("/add", (req,res)=> {

    const ln = req.body.ln;
    const fn = req.body.fn;
    const id = req.body.id;
    const email = req.body.email;
    const password = req.body.password;

    // query for inserting data in  database
    const sql = 'INSERT INTO student_info VALUE ("${0}","${ln}", "${fn}", "${id}", "${email}", "${password}")';
    conn.query(sql,(err)=>{
        if(err) throw err
        console.log("Data Inserted!");
        res.redirect('/')
    });
   
})
app.listen(9000, ()=>{
    console.log("Listen to port 9000")
});