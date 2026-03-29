import MenuCategory from "../models/MenuCategory.js";
import MenuItem from "../models/MenuItem.js";

// Create Category
export const createCategory = async (req, res) => {
   try {
      const { name } = req.body

      const category = await MenuCategory.create({
         name,
         restaurantId: req.user.restaurantId
      })
      res.status(201).json(category)
   } catch (error) {
      res.status(500).json({ message: error.message })
   }
}

// Create Menu Item
export const createMenuItem = async (req, res) => {
   try {
      const { name, price, categoryId } = req.body

      const item = await MenuItem.create({
         name,
         price,
         categoryId,
         restaurantId: req.user.restaurantId
      })

      res.status(201).json(item)
   } catch (error) {
      res.status(500).json({ message: error.message })
   }
}

// Get Menu (for Restaurant)
export const getMenu = async (req, res) => {
   try {
      const categories = await MenuCategory.find({
         restaurantId: req.user.restaurantId
      })

      const items = await MenuItem.find({
         restaurantId: req.user.restaurantId
      })

      res.json({ categories, items })
   } catch (error) {
      res.status(500).json({ message: error.message })
      
   }
}