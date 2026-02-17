db.employee.insertOne(

    { 
        name: "Yash Pratap Singh",
        email: "yashpratapsingh28020@gmail.com",
        depart: "CSE",
        age: 20,
        location: ["FL", "OH"],
        date: Date()

    });

    //db.emp.insertMany([{},{},{}]) : INSERT MANY OBJECTS


    db.emp.insertMany([{
        name: "Yash Pratap Singh",
        email: "yashpratapsingh28020@gmail.com",
        depart: "CSE",
        age: 20,
        location: ["FL", "OH"],
        date: Date()

    },{
        name: "Shiv Pratap Singh",
        email: "shivpratapsingh28020@gmail.com",
        depart: "BBA",
        age: 25,
        location: ["YA", "HH"],
        date: Date()

    },{
        name: "Sharad Pratap Singh",
        email: "Sharadpratapsingh28020@gmail.com",
        depart: "BSC",
        age: 27,
        location: ["YY", "AA"],
        date: Date()

    }]);

    // findOne() - give first info list

