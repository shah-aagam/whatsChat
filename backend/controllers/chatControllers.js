import asyncHandler from "express-async-handler"
import Chat from "../Models/chatModel.js"
import User from "../Models/userModel.js"


export const accessChat = asyncHandler(async(req, res) => {
    const {userId} = req.body;
    if(!userId){
        console.log("UserID param not sent with request");
        return res.sendStatus(400);
    }

    var isChat = await Chat.find({
        isGroupChat: false,
        $and: [
            {users: {$elemMatch:{$eq: req.user._id}}},
            {users: {$elemMatch:{$eq: userId}}}
        ]
    }).populate('users', '-password').populate('latestMessage');

    isChat = await User.populate(isChat, {
        path: "latestMessage.sender",
        select: "name pic email",
    });

    if(isChat.length > 0){
        res.send(isChat[0]);
    }else{
        var chatData = {
            chatName: 'sender',
            isGroupChat: false,
            users: [req.user._id, userId],
        };

        try {
            const createdChat = await Chat.create(chatData);

            const FullChat = await Chat.findOne({_id: createdChat._id}).populate('users', '-password');

            res.status(200).send(FullChat);
        } catch (error) {
            res.status(400);
            throw new Error(error.message);
        }
    }
});

export const fetchChats = asyncHandler(async(req, res) => {
    try {
        Chat.find({users:{$elemMatch: {$eq: req.user._id}}})
         .populate("users", "-password")
         .populate("groupAdmin", "-password")
         .populate("latestMessage")
         .sort({updatedAt: -1})
         .then(async(results) => {
            results = await User.populate(results, {
                path: "latestMessage.sender",
                select: "name pic email",
            });

            res.status(200).send(results);
         })
    } catch (error) { 
        res.status(400);
        throw new Error(error.message);
    }
});


export const createGroupChat = asyncHandler(async (req, res) => {
  const { name, users } = req.body;

  if (!name || !users) {
    return res.status(400).json({
      message: "Please fill all the fields",
    });
  }

  if (users.length < 2) {
    return res.status(400).json({
      message: "More than 2 users are required to form a group chat",
    });
  }

  users.push(req.user._id);

  const groupChat = await Chat.create({
    chatName: name,
    users,
    isGroupChat: true,
    groupAdmin: req.user._id,
  });

  const fullGroupChat = await Chat.findById(groupChat._id)
    .populate("users", "-password")
    .populate("groupAdmin", "-password");

  return res.status(201).json(fullGroupChat);
});


export const renameGroup = asyncHandler(async(req, res)=> {
    const {chatId, chatName} = req.body;

    const updatedChat = await Chat.findByIdAndUpdate(
        chatId,
        {
            chatName, //key value pair is same i.e chatName = chatName
        },
        {
            new: true,
        }
    )
    .populate("users","-password")
    .populate("groupAdmin","-password");

    if(!updatedChat){
        res.status(404);
        throw new Error("Chat Not Found");
    }else{
        res.json(updatedChat);
    }
});

export const addToGroup = asyncHandler(async(req, res)=>{
    const {chatId, userId} = req.body;

    const added = await Chat.findByIdAndUpdate(chatId,{
        $push: {users: userId},
    },
    {
        new: true
    })
    .populate("users","-password")
    .populate("groupAdmin","-password");

    if(!added){
        res.status(404);
        throw new Error("Chat Not Found");
    }else{
        res.send(added);
    }
});

export const removeFromGroup = asyncHandler(async(req, res)=>{
    const {chatId, userId} = req.body;

    const removed = await Chat.findByIdAndUpdate(chatId,{
        $pull: {users: userId},
    },
    {
        new: true
    })
    .populate("users","-password")
    .populate("groupAdmin","-password");

    if(!removed){
        res.status(404);
        throw new Error("Chat Not Found");
    }else{
        res.send(removed);
    }
});
