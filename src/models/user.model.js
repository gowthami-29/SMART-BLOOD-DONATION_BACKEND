const supabase =require('../config/supabase.config')
const findUserByEmail=async(email)=>{
    const {data,error}=await supabase
    .from("userss")
    .select("*")
    .eq("email",email)
    .maybeSingle()
    if(error) throw error;
    return data
}
const createUser=async(payload)=>{
    const {data,error}=await supabase
    .from("userss")
    .insert([payload])
    .select()
    if(error) throw error;
    return data
}
module.exports={findUserByEmail,createUser}