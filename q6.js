db.yas.updateOne( 

    {email: "cathy@gmail.com"},
    {$set: {salary:35000}},
    {name: "Visyanshu"},
    {age: 28},
    {depart: "Business"},
    {upsert:true}
);


db.yas.updateOne( 

    {email: "cathy@gmail.com"},
    {$inc: {salary:3500}}
)

db.yas.updateMany( 

    {},

    {$inc: {salary:35000}}     // set : upadate the value
) 


db.yas.updateMany( 

    {email:"yashpratapsingh28020@gmail.com"},{$set: {points:1},
 
},

    {$inc: {salary:35000}}     // set : upadate the value
)


db.yas.deleteMany( 

    {email:"yashpratapsingh28020@gmail.com"}
)