const express = require("express")
const router = express.Router()

const {authenticate} = require("../middlwares/auth.middleware")
const {createBloodRequest, getBloodRequests, getBloodRequestById, 
    changeRequestStatus, getMyRequestsController,
    getAllRequestsController} = require("../controllers/request.controller")

router.post("/blood-request",authenticate,createBloodRequest)
router.get("/blood-request",authenticate,getBloodRequests)
router.get("/blood-request/:id",authenticate,getBloodRequestById)
router.patch("/blood-request/:id",authenticate,changeRequestStatus)
router.get("/my-requests",authenticate,getMyRequestsController)
router.get("/blood-requests",getAllRequestsController)
module.exports = router