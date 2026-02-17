// HOW TO JOIN THE COLLECTIONS

db.orders.aggregate([{
    $project:{ 
        _id:0,
        emid:1,
        ordervalue:1,
    }
}]) 
// Left outer join from emp to orders
db.emp.aggregate([{
    $lookup:{ 
        from:"orders",
        localField: "_id",
        foreignField: "empid",
        as: "orders"
    }
}])

db.emp.aggregate([{
    $lookup:{ 
        from:"orders",
        localField: "_id",
        foreignField: "empid",
        as: "orders"
    }
},{$unwind:"$orders"}])

db.emp.aggregate([{
    $lookup:{ 
        from:"orders",
        localField: "_id",
        foreignField: "empid",
        as: "orders"
    }
},
{$project: 
    {name:1,orders:1,product:"$orders.product",orderValue:"$orders.orderValue"}

}])

db.employee.aggregate([ 
    {$lookup:{ 
        from: 'emp',
        let: {uid:"_id"},
        pipeline:[{ 
            $match:{ 
                $expr:{$eq:["$_id","$$uid"]}
            }
        }],
        as: "users"
    }}
])

db.emp.aggregate([
  { $match: { depart: "HR" } },
  { $project: { name: 1, email: 1 } },
  { $sort: { name: 1 } },
  { $limit: 3 },
  { $skip: 1 },
]);

db.employee.aggregate([ 
    { 
        $lookup:{ 
            from:"orders",
            let: {uid: "$_id"},
        }
    }
])