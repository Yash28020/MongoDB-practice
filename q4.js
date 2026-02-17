db.emp.find({},{})// first {}: filter and second {}: columns

db.emp.find({ depart: "BBA"}) // full input list

db.emp.find({ depart: "BBA"},{name:1}) // only give name

db.emp.find({ depart: "BBA",age: 25},{name:1,_id:1,age:1})

 db.emp.find().limit(3) // give full collections and query

  db.emp.find().skip(2) // skip one list

  db.emp.find().limit(3).skip(1)

  db.emp.find().sort({name:-1})

  db.emp.find().limit(3).skip(1).sort({name:-1})

  db.emp.find().count() // count 