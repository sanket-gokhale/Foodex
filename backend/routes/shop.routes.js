import express from 'express'
import isAuth from '../middlerwares/isAuth.js'
import { creatEditeShop, getMyShop, getAllShops } from '../controllers/shop.controllers.js'
import { upload } from '../middlerwares/multer.js'



const shopRouter = express.Router()



shopRouter.post("/create-edit", isAuth, upload.single("image"), creatEditeShop)
shopRouter.get("/get-my", isAuth, getMyShop)
shopRouter.get("/get-all", getAllShops)


export default shopRouter