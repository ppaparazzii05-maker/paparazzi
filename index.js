const express = require('express')
const products = require('./products')

const app = express()
app.use(express.json())



app.get("/products",(req,res)=>{
    const{category}=req.query
    if(category){
        const productCategory= products.filter((product)=> product.category.toLowerCase() == category)
      return res.json({message:`products with ${category} received sucessfully`, productCategory})
    }
return res.json({message:"products received sucessfully",products})
})

app.get("/product/:id", (req, res) => {
    const { id } = req.params
    
    const foundProduct = products.find((product) => product.id == id);

    return res.json({message: "The product found successfully", foundProduct})
})

app.get("/", (req, res)=>{
    const {rating} = req.query

    if(rating){
     const requestedRating =products.filter(product => product.rating >= parseFloat(rating))
     
     return res.json({requestedRating})
    }

    return res.json(products)

})
app.post("/add-product", (req, res) => {
  const newProduct = req.body;
  

  const allProducts =  [...products, newProduct]


  return res.status(201).json({ message: "Products retrieved successfuly", allProducts });
})

app.patch('/product/:id', (req, res)=>{
    const {id} = req.params
    const body = req.body

    const productIndex = products.findIndex(p => p.id == id)

    products[productIndex].stock = body.stock

    console.log(products[productIndex]);

 
})

app.listen(10000,()=>{
    console.log('select port on 10000')
})