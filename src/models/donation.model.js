const supabase = require("../config/supabase.config")

const createDonation = async(payload)=>{

 const {data,error} = await supabase
   .from("donations")
   .insert([payload])
   .select()

 if(error) throw error

 return data
}
const getMyDonations = async (donorId) => {

  const { data, error } = await supabase
    .from("donations")
    .select("*")
    .eq("donor_id", donorId)

  if (error) throw error

  return data
}

module.exports = {createDonation,getMyDonations}