
import productModel from "../models/productModel.js";
//function for add product

import {v2 as cloudinary} from "cloudinary";

const addProduct=async(req,res)=>{
    try{
        const {name,description,price,category,subCategory,sizes,bestseller}=req.body
        const image1=req.files.image1 && req.files.image1[0];
        const image2=req.files.image2&&req.files.image2[0];
        const image3=req.files.image3&&req.files.image3[0];
        const image4=req.files.image4&&req.files.image4[0];

        const images=[image1,image2,image3,image4].filter((item)=>item!==undefined)
        let imagesURL=await Promise.all(
            images.map(async(item)=>{
                let result=await cloudinary.uploader.upload(item.path,{resource_type:'image'});
                return result.secure_url;

            })
        )
const productData={
    name,
    description,
    
    category,
    price:Number(price) ,
    subCategory,
    bestseller:bestseller==="true"?true:false,
    sizes:JSON.parse(sizes),
    images:imagesURL,
    date:Date.now()
}
console.log(productData);

const product=new productModel(productData);
await product.save();



        console.log(imagesURL);
        console.log(name,description,price,category,subCategory,sizes,bestseller);
        
        res.json({message:"Add product route",success:true});
    }
    catch(error){
        console.log(error);
        res.json({message:"Error in adding product",success:false});
    }
}

//function for list product
const listProduct=async(req,res)=>{
    try{
        const products=await productModel.find({});
        res.json({message:"Product list fetched",success:true,products});
    }
    catch(error){
        console.log(error);
        res.json({message:"Error in listing product",success:false});
    }

}
//function for list product
 const removeProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required"
      });
    }

    const deleted = await productModel.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      message: "Product removed successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error in removing product"
    });
  }
};

//function for list product
const singleProduct=async(req,res)=>{
    try{
        const {productID}=req.body;
        const product=await productModel.findById(productID);
        res.json({message:"Single product fetched",success:true,product});
    }catch(error){
        console.log(error);
        res.json({message:"Error in fetching single product",success:false});
    }
}

export {addProduct,removeProduct,listProduct,singleProduct};