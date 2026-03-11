const express = require("express")
const router = express.Router()
const {authenticate} = require("../middlwares/auth.middleware")
const {getDonors, getDonorsController} = require("../controllers/donor.controller")

router.get("/donors/:blood_group",getDonors)
router.get("/donors",authenticate,getDonorsController)
module.exports = router