const User=require("../models/user");

async function handleAllUsers(req,res){
    
  const allDBUsers = await User.find({});
  return res.send(allDBUsers);

}


async function handleGetUserById(req,res){
    const user = await User.findById(req.params.id)
    res.json(user);
    
}

async function handleUpdateUserById(req,res){
    
    await User.findByIdAndUpdate(req.params.id, {lastName:"Vasist"});
    res.send("success");

}


async function handleDeleteUserById(req,res){
    
    await User.findByIdAndDelete(req.params.id);
    return res.send(`deleted the user with the userid ${req.params.id}`);
}

async function handleCreateUser(req,res){
     const body = req.body;
  if( !body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
    return res.status(400);
  }
  const user = await User.create({
    firstName:body.first_name,
    lastName:body.last_name,
    email:body.email,
    gender:body.gender,
    jobTitle:body.job_title
  })
  return res.status(201).send("user created");

}


module.exports={
    handleAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateUser

}