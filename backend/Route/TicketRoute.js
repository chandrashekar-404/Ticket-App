const express = require('express');
const router = express.Router();
const Ticket = require('../Models/Ticket');

router.post('/', async (req, res) => {
    try {
        console.log("Incoming data:", req.body);

        const newTicket = new Ticket({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            createdby: req.body.createdby
        });

        const savedTicket = await newTicket.save();

        res.status(201).json(savedTicket);
    } catch (err) {
        console.error("Error saving ticket:", err.message); 
        res.status(400).json({
            message: "Failed to save the ticket",
            error: err.message
        });
    }
});

router.get('/', async (req, res) => {
    try{
        const data = await Ticket.find();
        res.json(data);
    }catch(error){
        res.status(500).json({message: "Faile to retrieve the data", error:errormessage});
    }
});

router.patch('/:id', async(req,res)=>{
    try{
        const updateTicket= await Ticket.findByIdAndUpdate(
            req.params.id,
            req.body,{new : true}
        );
        res.json(updateTicket);
    }catch(eroor){
        res.status(400).json({message:eroor});
    }
});

router.delete('/:id', async(req,res)=>{
    try{
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({message:'Deleted'});
    }catch(error){
        res.json(400).json({error:err.message});
    }
})
module.exports = router;