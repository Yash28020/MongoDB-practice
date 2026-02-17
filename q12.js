show collections

db.courses.aggregate([ 
    { 
        $lookup:{ 
            from:"modules",
            let:{courseId: "$_id"},
            pipeline:[ 
                {$match:{$expr:{$eq:["$co urseId","$$couseId"]}}
            }
            {$lookup:{ 
                from:"lessons",
                let:{moduleId:"$_id"},
                pipeline:[{$match:{$expr:{$eq:["$moduleId","$$moduleId"]}}}]
            }}
            ]
        }
    }
])