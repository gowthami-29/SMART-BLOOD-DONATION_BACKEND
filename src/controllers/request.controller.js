const supabase = require("../config/supabase.config")
const {createRequest, getAllRequest,updateRequestStatus,getMyRequests} = require("../models/request.model")

const createBloodRequest = async(req,res)=>{

 try{

  const userId = req.user.id

  const {blood_group,units,location,hospital_name} = req.body

  const request = await createRequest({
    user_id:userId,
    blood_group,
    units,
    location,
    hospital_name
  })

  res.json(request)

 }catch(error){
   res.status(500).json({error:error.message})
 }

}

const getBloodRequests=async(req,res)=>{
  try {
const requests=await getAllRequest()
res.json(requests)
    
  } catch (error) {
    res.status(500).json({
      error:error.message
    })
  }
}


const getBloodRequestById= async(req,res)=>{
  try {
    const {id}=req.params
    const {data,error}=await supabase
    .from("blood_requests")
    .select("*")
    .eq("id",id)
    .single()
    if(error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({
      error:error.message
    })
  }
}


const changeRequestStatus = async (req, res) => {

  try {

    const { id } = req.params
    const { status } = req.body

    const result = await updateRequestStatus(id, status)

    res.json(result)

  } catch (error) {

    res.status(500).json({ error: error.message })

  }

}
const getMyRequestsController = async (req, res) => {

  try {

    const userId = req.user.id

    const requests = await getMyRequests(userId)

    res.json(requests)

  } catch (error) {

    res.status(500).json({ error: error.message })

  }

}



const getAllRequestsController = async (req,res) => {

try{

const requests = await getAllRequest()

res.json(requests)

}catch(err){

res.status(500).json({error:err.message})

}

}



module.exports = { getAllRequestsController,createBloodRequest,getBloodRequests,getBloodRequestById,changeRequestStatus
  ,getMyRequestsController
}