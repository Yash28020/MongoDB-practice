db.emp.aggregate( 
    [ 
        { 
            $project:{ 
                _id:0,
                name:1,
                salary:1
            }
        }
    ]
)



db.users.aggregate([{$sort: {name:1}}]) /// sorting by name
[
  {
    _id: ObjectId('6981ac0ed6442b3a73628ca1'),
    name: 'Pratiksha',
    email: 'praty2802@gamil.com',
    password: 6754
  },
  {
    _id: ObjectId('6981ac0ed6442b3a73628ca0'),
    name: 'Yash',
    email: 'yashpratpsingh2802@gamil.com',
    password: 12349
  }
]
flipkart>  db.users.aggregate([{$project: {_id:0,name:1,email:1}},{$sort: {name:1}}])// ONLY DISPLAY NAME AND EMAIL
[
  { name: 'Pratiksha', email: 'praty2802@gamil.com' },
  { name: 'Yash', email: 'yashpratpsingh2802@gamil.com' }
]