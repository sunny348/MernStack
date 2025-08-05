const ratelimit = require("../config/upstash")

const rateLimiter = async (req,res,next) => {

    try {

        const {success} = ratelimit.limit("my-limit-key");

        if(!success){
            return res.status(429).json({message: "Too many request,please try again later"});

        }
        next();

    }
    catch (error){
        console.log("Rate limir error", error);
        next(error);

    }
}
module.exports = rateLimiter;
