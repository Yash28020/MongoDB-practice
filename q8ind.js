db.users.getIndexes() // Get indexes
[ { v: 2, key: { _id: 1 }, name: '_id_' } ]


flipkart>  db.users.getIndexes([{$project: {email:1}}]) 
[ { v: 2, key: { _id: 1 }, name: '_id_' } ]


flipkart> db.users.createIndex({email:1}) // Create index of any variable
email_1


flipkart> db.users.getIndexes()
[
  { v: 2, key: { _id: 1 }, name: '_id_' },
  { v: 2, key: { email: 1 }, name: 'email_1' }
]
flipkart> db.users.dropIndex({email:1})  // remove indexes

{ nIndexesWas: 2, ok: 1 }
flipkart> db.users.getIndexes()
[ { v: 2, key: { _id: 1 }, name: '_id_' } ]