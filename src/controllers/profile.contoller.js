const {
  createProfile,
  getProfileById,
  updateProfile
} = require("../models/profile.model")

const createUserProfile = async (req, res) => {

  try {

    const userId = req.user.id
  

    const { blood_group, location, phone,last_donation_date } = req.body

    const profile = await createProfile({
      id: userId,
     
      blood_group,
      location,
      phone,
      last_donation_date
    })

    res.json(profile)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }

}


const getProfile = async (req, res) => {

  try {

    const userId = req.user.id

    const profile = await getProfileById(userId)

    res.json(profile)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }

}


const updateUserProfile = async (req, res) => {

  try {

    const userId = req.user.id

    const { blood_group, location, phone } = req.body

    const profile = await updateProfile(userId, {
      blood_group,
      location,
      phone
    })

    res.json(profile)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }

}

module.exports = {
  createUserProfile,
  getProfile,
  updateUserProfile
}