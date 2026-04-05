import Shop from "../models/shop.model.js";
import User from "../models/user.model.js";
import Item from "../models/item.model.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

export const creatEditeShop = async (req, res) => {
    try {
        console.log("Creating/editing shop for user:", req.userId);
        const { name, city, state, address } = req.body;
        console.log("Request body:", { name, city, state, address });

        let image;
        if (req.file) {
            console.log("Uploading image:", req.file.path);
            image = await uploadOnCloudinary(req.file.path);
            console.log("Image uploaded:", image);
        }

        let shop = await Shop.findOne({ owner: req.userId });
        console.log("Existing shop:", shop);

        if (!shop) {
            console.log("Creating new shop");
            if (!image) {
                return res.status(400).json({ message: "Image is required for creating a new shop" });
            }
            shop = await Shop.create({
                name, city, state, address, owner: req.userId, image
            });
        } else {
            console.log("Updating existing shop");
            const updateData = {
                name, city, state, address, owner: req.userId
            };
            if (image) {
                updateData.image = image;
            }
            shop = await Shop.findByIdAndUpdate(shop._id, updateData, { returnDocument: 'after' });
        }

        console.log("Populating shop with owner");
        await shop.populate("owner");
        console.log("Shop created/updated successfully:", shop);

        return res.status(201).json(shop);
    } catch (error) {
        console.error("Create shop error:", error);
        return res.status(500).json({ message: `Create shop error: ${error.message}` });
    }
};


export const getMyShop = async (req, res) => {
    try {
        const shop = await Shop.findOne({ owner: req.userId }).populate("owner items")

        if (!shop) {
            return res.status(200).json(null)
        }

        return res.status(200).json(shop)
    } catch (error) {
        return res.status(500).json({ message: `create shop error${error}` })
    }
}

export const getAllShops = async (req, res) => {
    try {
        const shops = await Shop.find({}).populate("owner").sort({ createdAt: -1 })

        return res.status(200).json({ shops })
    } catch (error) {
        return res.status(500).json({ message: `Get all shops error: ${error.message}` })
    }
}
