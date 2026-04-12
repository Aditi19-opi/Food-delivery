import jwt from 'jsonwebtoken'

const authMiddleware = async (req, res, next) => {
    const token = req.headers.authorization;
    if(!token) {
        return res.json({success:false, message:"Unauthorized login"})
    }
    const auth = token.split(" ")[1];
    try {
        const token_decode = jwt.verify(auth, process.env.JWT_SECRET)
        req.body.userId = token_decode.id
        next()
    } catch (error) {
        console.log(error)
        res.json({success:false, message:"Error"})
    }

}

export default authMiddleware; 