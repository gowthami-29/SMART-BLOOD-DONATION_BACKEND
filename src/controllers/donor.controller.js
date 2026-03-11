const {getDonorsByBloodGroup, getDonorss} = require("../models/donor.model")

const getDonors = async(req,res)=>{

 try{

  const {blood_group} = req.params

  const donors = await getDonorsByBloodGroup(blood_group)

  res.json(donors)

 }catch(error){
   res.status(500).json({error:error.message})
 }

}

const getDonorsController = async (req, res) => {

  try {

    const { blood_group, location } = req.query

    const donors = await getDonorss(blood_group, location)

    res.json(donors)

  } catch (error) {

    res.status(500).json({ error: error.message })

  }

}

module.exports = { getDonorsController,getDonors }

