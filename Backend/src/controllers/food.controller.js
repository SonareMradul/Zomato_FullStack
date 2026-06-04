import foodModel from '../models/food.model.js';
// import foodController from '../controllers/food.controller.js'
import storageService from '../services/storage.service.js';
import {v4 as uuid}  from 'uuid';

async function createFood(req, res){
    console.log(req.foodPartner);
    console.log(req.body);
    console.log(req.file);
    const fileUploadResult  = await storageService.uploadFile(req.file.buffer, uuid())
    console.log(req.file);
console.log(fileUploadResult);
    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult._id,
        foodPartner: req.foodPartner._id
    })
    res.status(201).json({
        message:"food created successfully",
        food: foodItem
    })
    
}
export default {createFood}