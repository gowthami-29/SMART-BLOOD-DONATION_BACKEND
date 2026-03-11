const express = require("express")
const router = express.Router()

const {
  createUserProfile,
  getProfile,
  updateUserProfile
} = require("../controllers/profile.contoller")
const { authenticate } = require("../middlwares/auth.middleware")

router.post("/profile",authenticate,createUserProfile)

router.get("/profile",authenticate, getProfile)

router.put("/profile",authenticate, updateUserProfile)

module.exports = router