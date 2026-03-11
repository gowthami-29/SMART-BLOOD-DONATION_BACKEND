const express = require("express")
const router = express.Router()

const {authenticate} = require("../middlwares/auth.middleware")
const {acceptDonation, getMyDonationsController} = require("../controllers/donation.controller")

router.post("/donate",authenticate,acceptDonation)
router.get("/my-donations",authenticate,getMyDonationsController)

module.exports = router