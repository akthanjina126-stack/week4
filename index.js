const mongoose = require('mongoose')

const password = encodeURIComponent(process.env.MONGO_PASSWORD)
    .replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16));

const MONGO_URI =
    `mongodb+srv://akthanjina126_db_user:${password}@cluster0.mtprrhs.mongodb.net/`;

//1.Extend the Schema: Add 'city' field

const PersonSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age: Number,
    gender: String,
    salary: Number,
    city:String

});

const Person = mongoose.model(
    'modelname',
    PersonSchema,
    'personCollection'
);

//2.Insert Data

async function insertMany() {
    const manypersons = [
        {name:'Thanjina', age:22, gender:'Female', salary:1450, city:'London'},
        {name:'Johnathon', age:30, gender:'Male', salary:2000, city:'Birmingham'},
        {name:'Alice', age:28, gender:'Female', salary:1800, city:'London'},
        {name:'Bobe', age:35, gender:'Male', salary:2200, city:'wales'},
        {name:'Emma', age:25, gender:'Female', salary:1600, city:'Chalsea'}
    ];
    const result = await Person.insertMany(manypersons);

    console.log('Many documents inserted');
    console.log(result);
}

//3.Creare a Query:Displays only the people from a specific city (e.g., London) 

async function findPeopleByCity(targetCity) {
    const docs = await Person.find({ city: targetCity })
        .sort({ salary: 1 })
        .select('name salary age city');
        
    console.log(`--- People living in ${targetCity} ---`);
    docs.forEach(doc => {
        console.log(`Name: ${doc.name}, Age: ${doc.age}, Salary: ${doc.salary}, City: ${doc.city}`);
    });
}

async function main() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected successfully');

        //await Person.deleteMany({});

        await insertMany();
        await findPeopleByCity('London');

    } 
    catch (err) 
    {
        console.error('Error:', err);
    } 
    finally 
    {
        await mongoose.connection.close();
        console.log('Connection closed');
    }
}

main();