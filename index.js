//mongoose Load from librrary
const mongoose = require('mongoose');
//Let's connect the moongose
mongoose.connect("mongodb://localhost:27017/testdb")
.then( async () => {
    const students = mongoose.model("Person", {name: String,age: Number,city:String});




await students.create({name: "Manoj", age:22,city:"Coimbatore"});
    await students.create({name: "Ragul", age:25,city:"Chennai"});
    await students.create({name: "Priya", age:19,city:"Coimbatore"});
    await students.create({name: "Karthik", age:28,city:"Bangalore"});
    await students.create({name: "Divya", age:21,city:"Coimbatore"});
    await students.create({name: "Sneha", age:18,city:"Chennai"});
    console.log(" Persons Inserted");
  //Chennai OR age < 21
  const city= await students.find({ $or: [{ city: "Chennai" }, { age: { $lt: 21 } }] });
  console.log("Q2: Chennai OR Age < 21", city);

  //  Coimbatore AND age >= 22
  const ages= await students.find({ city: "Coimbatore", age: { $gte: 22 } });
  console.log("Q3: Coimbatore AND Age >= 22", ages);

  //  Only names, sorted by age descending
  const names = await students.find().sort({ age: -1 }).select("name -_id");
  console.log("Q4: Names sorted by age (desc)", names);

  //  Youngest 2 students
  const stds = await students.find().sort({ age: 1 }).limit(2);
  console.log("Q5: Youngest 2 students", stds);

  //  Update Chennai → Chennai (Tamil Nadu)
  await students.updateMany({ city: "Chennai" },{ $set: { city: "Chennai (Tamil Nadu)" } });
  const tamil = await students.find({ city: "Chennai (Tamil Nadu)" });
  console.log("Q6: Updated Chennai students", tamil);

  // Increase age +2 for Coimbatore students
  await students.updateMany({ city: "Coimbatore" }, { $inc: { age: 2 } });
  const num = await students.find({ city: "Coimbatore" });
  console.log("Q7: Increased age of Coimbatore students", num);

  // Delete students age > 26
  await students.deleteMany({ age: { $gt: 26 } });
  const det = await students.find();
  console.log("Q8: Deleted students age > 26 (Remaining list)", det);

  //  Final list (only name & city)
  const final = await students.find().select("name city -_id");
  console.log("Final list", final);


 await mongoose.disconnect();
})
.catch(err => console.error(err));