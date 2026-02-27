const app = require("./index")

const PORT = process.env.PORT || 7003 
app.listen(PORT,()=>{
console.log(`Hello!! Server is Started at ${PORT}`);
});