import React, { useState } from 'react';
import Header from './Header';
import Foodcards from './Foodcards';
import Herosection from './Herosection';
import Cartsystem from './Cartsystem';
import Foodcategories from './Foodcategories';
import Footer from './Footer';
import { Routes, Route } from 'react-router-dom';
import { Login } from './Login';
import { Signup } from './Signup';


function App() {
  const categories=[
    {id:1, name: "All", img: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png" },
  { id: 2, name: "Burger", img: "/images/burger.png" },
  { id: 3, name: "Pizza", img: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png" },
  { id: 4, name: "Chinese", img: "/images/chowmein.png" },
  { id: 5, name: "Sandwich", img: "/images/image14.webp" },
  { id: 6, name: "Soup", img: "/images/image2.avif" }
  ];
   
  const dishes=[
    {id:1, name:'burger', category:"Burger", price:250, img:'/images/burger.png'},
    {id:2, name:'cheese-burger', category:"Burger", price:300, img:'/images/cheese-burger.png'},
    {id:3, name:'chowmein', price:150, category:"Chinese", img:'/images/chowmein.png'},
    {id:4,  name:'sandwich', price:180, category:"Sandwich", img:'/images/image14.webp'},
    {id:5,  name:'burger', price:200, category:"Burger", img:'/images/featured.jpg'},
    {id:6,  name:'pizza', price:259, category:"Pizza", img:'/images/food_icon01.jpg'},
    {id:7,  name:'burger', price:180, category:"Burger", img:'/images/food_icon05.jpg'},
    {id:8,  name:'magerita', price:300, category:"Pizza", img:'/images/food_icon06.jpg'},
    {id:9,  name:'spanish soup', price:100, category:"Soup", img:'/images/image2.avif'},
    {id:10,  name:'noodles', price:120, category:"Chinese", img:'/images/image4.avif'},
    {id:11,  name:'pasta', price:135, category:"Chinese", img:'/images/image5.avif'},
    {id:12,  name:'oven pizza', price:125, category:"Pizza", img:'/images/image9.avif'},
    {id:13,  name:'tomato oven pizza', price:330, category:"Pizza", img:'/images/image10.avif'},
    {id:14,  name:'aloo burger', price:69, category:"Burger", img:'/images/image11.avif'},
    {id:15,  name:'new premium bun', price:100, category:"Burger", img:'/images/image12.avif'},
    {id:16,  name:'tomato', price:100, category:"Soup", img:'/images/image13.avif'},
    {id:17,  name:'tosted bread soup', price:150, category:"Soup", img:'/images/image15.avif'},
    {id:18,  name:'bread and roll', price:200, category:"Sandwich", img:'/images/image17.avif'},
    {id:19,  name:'white sauce pasta', price:160, category:"Chinese", img:'/images/image18.avif'},
    {id:20,  name:'garlic bread', price:90, category:"Sandwich", img:'/images/image19.avif'},
    {id:21,  name:'pasle soup', price:150, category:"Soup", img:'/images/image22.avif'}
  ];
  const [cart, setCart] = useState([]);
  const[open,setOpen]=useState(false);
   
  const [activeCategory,setActiveCategory]=useState("All")
  const handleRemove=(indexToRemove)=>{
    const updateCart=cart.filter((_,index)=>index!== indexToRemove);
    setCart(updateCart);
  };
  const handleAddToCart = (item) => {
    setCart([...cart, item]);
  };

  const [searchTerm, setSearchTerm] = useState("");

  const filterdDishes=dishes.filter((dish)=>{
    const matchesSearch=dish.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory=activeCategory==="All"||dish.category===activeCategory;

    return matchesSearch && matchesCategory;
  })

  const [showSuccess,setShowSuccess]=useState(false);
  const handleCheckout=()=>{
    setOpen(false);
    setCart([]);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);

  };
  return (
    <>
    <div className="App">
      <Header cartCount={cart.length} onOpenCart={()=>setOpen(true)} />
      
      <Routes>
        <Route path="/" element={
          <>
      <Herosection/>

      <Foodcategories categories={categories} onSelectCategory={setActiveCategory} activeCategory={activeCategory}/>

      <div className="search">
        <input type="text" placeholder="search for food(pizza , burger...)"
        onChange={(event)=>setSearchTerm(event.target.value)}/>
      </div>

      <div className="food-list">
        {
          filterdDishes.length>0?(
            filterdDishes.map((dish)=>(
              <Foodcards key={dish.id} dish={dish} onAdd={handleAddToCart}/>
            ))
          ):(
            <div className="no-results">
              <h2>Ooops!No{activeCategory} found.</h2>
            </div>
          )
        }
        </div>
        </>
        }/>
        
        <Route path="/menu" element={
          <>
          <div style={{marginTop:'80px'}}>
            <Foodcategories categories={categories} onSelectCategory={setActiveCategory} activeCategory={activeCategory}/>

      <div className="search">
        <input type="text" placeholder="search for food(pizza , burger...)"
        onChange={(event)=>setSearchTerm(event.target.value)}/>
      </div>

      <div className="food-list">
        {
            filterdDishes.map((dish)=>(
              <Foodcards key={dish.id} dish={dish} onAdd={handleAddToCart}/>
  ))}
            </div>
            </div>
            </>
         }/>

         <Route path="/login" element={<Login/>}/>

          <Route path="/signup" element={<Signup/>}/>
         </Routes>

        <Footer/>
        
      </div>
       {
        open && (
          <Cartsystem cartItems={cart} onClose={()=>setOpen(false)} onRemove={handleRemove} onCheckout={handleCheckout}/>
        )
       }

       {
                showSuccess && (
                    <div className="success-pop">
                        <div className="success-content">
                            <span className="tick-icon">✔</span>
                            <div>
                                <h3>order placed Successfully!</h3>
                                <p>Aapka khana raaste mein hai. 🛵</p>
                            </div>
                        </div>
                  </div>
  )}
  
    </>
          
  );
}

export default App;