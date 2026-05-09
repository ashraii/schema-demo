const mongoose = require("mongoose"); 
mongoose.connect("mongodb://127.0.0.1:27017/schemaDemo") 
.then(() => { 
console.log("Database Connected"); 
runApp(); 
}) 
.catch((err) => { 
console.log("Connection Error:", err); 
}); 
async function runApp() { 
const userSchema = new mongoose.Schema({ 
name: String, 
email: String, 
age: Number, 
}); 
const User = mongoose.model("User", userSchema); 
try { 
const newUser = new User({ 
name: "John Doe", 
email: "john@example.com", 
age: 21, 
}); 
const savedUser = await newUser.save(); 
console.log("Data Inserted:", savedUser); 
const users = await User.find(); 
console.log("All Users:", users); 
} catch (error) { 
console.log("Error:", error.message); 
} finally { 
// Optional: close connection 
mongoose.connection.close(); 
} 
}