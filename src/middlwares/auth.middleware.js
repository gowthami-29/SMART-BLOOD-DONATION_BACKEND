const jwt=require("jsonwebtoken")
require("dotenv").config()
exports.authenticate=async(req,res,next)=>{
    try {
        console.log(req.headers);
        
        const authHeader=req.headers.authorization
        if(!authHeader || !authHeader.startsWith('Bearer '))
        {
            return res.status(400).send({
                status:false,
                error:'token is missing'
            })
        }
        const token=authHeader.split(" ")[1]
        const decoded=await jwt.verify(token,process.env.JWT_ACCESS_SECRET)
        req.user=decoded
        next()
    } catch (error) {
        console.log("jwt error:",error.message);
        return res.status(401).json({
            status:false,
            message:error.message
        })
        
    }
}
