const JWT = require("jsonwebtoken");

const secret="sarthak@!@#"

function createTokenForTheUser(user){
    const payload={
        _id:user._id,
        email:user.email,
        profileImageURL:user.profileImageURL,
        role:user.role
    }
    const token=JWT.sign(payload,secret); //gives us the token which stored our payload indirectly
    return token;
}

function validateToken(token){
    const payload=JWT.verify(token,secret); //verify that the token is our only and then give us the payload related to that token
    return payload;
}


module.exports={
    validateToken,
    createTokenForTheUser
}