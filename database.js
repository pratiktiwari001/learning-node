const {MongoClient} = require("mongodb");
const url = "your_mongodb_connection_string_here"

const client = new MongoClient(url);

const dbName = "HelloWorld"

async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('User');

  //Insert Data
  // one document or record
  // firstname, secondname, age, city, course, phone are the fields
  // rishi, ranjan, 22, delhi, b tech, 1111111111 are the values
  // document is a json object
  // json object is a key value pair
  // key is the field name and value is the value of the field  
  const data = { 
    firstname: 'Rishi',
    secondname: 'Ranjan',
    age: 22,
    city: 'Delhi',
    course: 'B Tech',
    phone: 1111111111
  };
  const insertResult = await collection.insertMany([data]);
  console.log('Inserted documents =>', insertResult);

  const data2 = { 
    firstname: 'Salman',
    secondname: 'Khan',
    age: 56,
    city: 'Mumbai',
    course: 'Acting',
    phone: 222222222
  };
  const insert2 = await collection.insertOne(data2);
  console.log("Inserted Document=>",insert2);
  // Accessing data
  const findResult = await collection.find({}).toArray();
  console.log('Found documents =>', findResult);

  const user = await collection.find({age : 56}).toArray();
  console.log("User with age 56 is =>",user);

  return 'done.';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());