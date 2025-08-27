const {nanoid}=require("nanoid") //use to generate short ids
const URL = require("../Models/url")


async function handleGenerateShortURL(req,res){
    const shortId= nanoid(8); //generates the id of 8 digits
    const body= req.body;
    if(!body.url) {res.status(400).send("Enter a Valid URL")}
    await URL.create({
        shortID: shortId,
        redirectURL: body.url,
        visitHistory:[]
    })

    return res.json({id:shortId});
}


async function handleGetAnalytics(req,res){
    const shortid=req.params.shortId;
    const result=await URL.findOne({shortID:shortid});
    console.log(result);
    res.json({totalClicks:result.visitHistory.length, analytics: result.visitHistory})
};

module.exports={
    handleGenerateShortURL,
    handleGetAnalytics
}

