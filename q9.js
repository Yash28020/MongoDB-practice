db.employee.find( 
    {},
    {name:1,depat:"$depart"} // CHANGE THE COLUMN NAME
)

db.users.insertMany([ 
    { 
        name:"Yash",
        age: 20,
        Address: {addr1: "50 verdin city", city:"Columbus",state:"UP"}
    },
    { 
        name:"Pratiksha",
        age: 22,
        Address: {addr1: "65 ayodhya city", city:"Lucknow",state:"UP"}
    },
    { 
        name:"Ankit",
        age: 20,
        Address: {addr1: "Airforce Nagpur city", city:"Patna",state:"Bihar"}
    } 
]
)   


db.users.find({},{name:1,age:1,"Address.city":1}) // Give only city in address

// ADD SKILL ARRAY FOR ALL USERS 
// AND POPULATE JAVA , PYTHON

db.users.updateMany(
    {},
    {$set: {
        skills : 
            ["Java","Python"]
        
    }}
)   


db.users.updateOne(
    {name:"Yash"},
    {$set: {
        skills : 
                ".NET"        
    }}
)   
//delete: delete the rows

// display only name and skills
db.users.find({},{name:1,skills:1})

// Using AGGREGATE same query

db.users.aggregate([{$project:{_id:0,name:1,skills:1}}])

db.users.aggregate([{$project:{_id:0,name:1,skills:1}},{$unwind:"$skills"}])