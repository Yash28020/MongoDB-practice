//create folder dbshards
//create folders conf,confr,s1,s1r,s2,s2r
//inside dbshards
//Note: these 6 folders represent servers
//located in 6 different locations or countries
//mongod --configsvr --replSet cf --dbpath "d:\dhsards\conf" --port 27018
//mongod --configsvr --replSet cf --dbpath "d:\dhsards\conf" --port 27019
//mongosh --port 27018

rs.initiate({ 
    _id:"cf",
    members:[ 
        {_id:0,host:"127.0.0.1:27018"},
        {_id:1,host:"127.0.0.1:27019"},

    ],
})

rs.config()
rs.status()

//// mongod --shardsvr -replSet s1 --dbpath "d:\dbshards\s1" --port 27021

// mongosh --port 27020
rs.initiate({ 
    _id:"s1",
    members: [{ 
        _id:0,host:"127.0.0.1:27020"},
        { _id:1,host:"127."},
    ]
})

rs.config()
rs.status()

//mongod --shardsvr -replSet s2 --dbpath "d:\dbshards\s2" --port 27022
//mongod --shardsvr  -replSet s2 --dbpath "d:\dbshards\s2r" --port 27023

// mongosh --port 27022

rs.initiate({
    _id:"s2",
    members:[ 
        {_id:0,host:"127.0.0.1:27022"},
        {_id:1,host:"127.0.0.1:27023"}
    ]
})

rs.config()
rs.status()

//mongos --configdb cf/127.0.0.1:27018,127.0.0.1:27019 --port 27050
// mongosh --port 27050
sh.addShard("s1/127.0.0.1:27020,127.0.0.1:27021")
sh.addShard("s1/127.0.0.1:27022,127.0.0.1:27023")
sh.status()

//use icici
sh.enableSharding("icici")
sh.shardCollections("icici.customers",{_id:1})
sh.get