const supabase = require("../config/supabase.config")

const createRequest = async(payload)=>{

 const {data,error} = await supabase
   .from("blood_requests")
   .insert([payload])
   .select()

 if(error) throw error

 return data
}
//get all pending request
const getAllRequest=async()=>{
  const {data,error}=await supabase 
  .from("blood_requests")
  .select("*")
  .eq("status","pending")
  if(error) throw error
  return data
}
const updateRequestStatus = async (id, status) => {

  const { data, error } = await supabase
    .from("blood_requests")
    .update({ status })
    .eq("id", id)
    .select()

  if (error) throw error

  return data
}
const getMyRequests = async (userId) => {

  const { data, error } = await supabase
    .from("blood_requests")
    .select("*")
    .eq("user_id", userId)

  if (error) throw error

  return data
}
module.exports = { createRequest,getAllRequest ,updateRequestStatus,getMyRequests}