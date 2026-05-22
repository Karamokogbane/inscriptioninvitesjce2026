import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
process.env.SUPABASE_URL,
process.env.SUPABASE_KEY
);

export default async function handler(req, res){

if(req.method !== "POST"){

return res.status(405).json({
success:false
});

}

const {
nom,
prenom,
structure,
sexe,
numero
} = req.body;

const { error } =
await supabase
.from("participants")
.insert([
{
nom,
prenom,
structure,
sexe,
numero,
date:new Date().toISOString()
}
]);

if(error){

console.log(error);

return res.status(500).json({
success:false,
error
});

}

return res.status(200).json({
success:true
});

}