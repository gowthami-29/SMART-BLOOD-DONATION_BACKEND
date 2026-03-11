const {createDonation,getMyDonations} = require("../models/donation.model")

const acceptDonation = async(req,res)=>{

 try{

  const donorId = req.user.id
  const {request_id} = req.body

  const donation = await createDonation({
    donor_id:donorId,
    request_id
  })

  res.json(donation)

 }catch(error){
   res.status(500).json({error:error.message})
 }

}

const getMyDonationsController = async (req, res) => {
  try {

    const donorId = req.user.id

    const donations = await getMyDonations(donorId)

    res.json(donations)

  } catch (error) {

    res.status(500).json({ error: error.message })

  }

}
module.exports = {acceptDonation,getMyDonationsController}