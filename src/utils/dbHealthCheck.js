const supabase = require('../config/supabase.config')
const dbHealthCheck= async()=>{
    try {
        const {error}=await supabase.from("userss").select("id").limit(1);
        if(error){
            console.log("supabase connection failed")
            console.log("fg",error);
            
            process.exit(1)
        }
        console.log("supabase connection is sucessfull")
    } catch (error) {
        console.log("error occured while connecting database")
    }
}
module.exports=dbHealthCheck;