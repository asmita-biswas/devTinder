const express = require('express');

const app = express();

//always prints Hello World from Express Server when we hit the server no matter what route we hit
// app.use((req,res)=>{
//     res.send('Hello World from Express Server');
// });

app.use("/test", (req, res) => {
    res.send('Hello World from Express Server Test Route');
});

app.get("/user", (req, res) => {
    res.send({
        firstName: "Asmita",
        lastName: "Biswas"
    });
});
app.post("/user", (req, res) => {
    res.send("Data Successfully Posted");
});

app.use("/dashboard", (req, res) => {
    res.send('Hello World from Express Server Dashboard Route');
});


app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
});