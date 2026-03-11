const supabase = require("../config/supabase.config")

const getDonorsByBloodGroup = async (blood_group) => {

 const {data,error} = await supabase
   .from("profiles")
   .select("*")
   .eq("blood_group",blood_group)

 if(error) throw error

 return data
}
const getDonorss =async(blood_group,location)=>{
  const {data,error}=await supabase
  .from("profiles")
  .select("*")
  .eq("blood_group",blood_group)
  .eq("location",location)
  if(error) throw error
  return data
}



module.exports = {getDonorsByBloodGroup,getDonorss}