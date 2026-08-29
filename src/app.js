const express = require('express');
const { adminAuth } = require('./middleware/auth');

const app = express();

//always prints Hello World from Express Server when we hit the server no matter what route we hit
// app.use((req,res)=>{
//     res.send('Hello World from Express Server');
// });
app.use('/admin',adminAuth);

app.use("/admin/test", (req, res, next) => {
        console.log("1st Test Route Hit");
        // res.send('Hello World from Express Server Test Route');
        next();
   },
   (req, res, next) => {
        console.log("2nd Test Route Hit");
        res.send('Hello World from Express Server Test Route');
   }
);

app.get("/user", (req, res) => {
    console.log("USER Route Hit");
    res.send({
        firstName: "Asmita",
        lastName: "Biswas"
    });
});
app.post("/user", (req, res) => {
    res.send("Data Successfully Posted");
}); 

app.use("/dashboard", (req, res, next) => {
    res.send('Hello World from Express Server Dashboard Route');
});


app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
});