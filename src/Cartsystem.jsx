const Cartsystem=({cartItems,onClose,onRemove,onCheckout})=>{
    const totalPrice= cartItems.reduce((acc,item)=>acc+item.price,0);

    const handlePayment = () => {
    const options = {
        key: "rzp_test_SaEvcQoNuYuK06", // <-- Yahan apni sahi Test Key ID check karein (rzp_test_...)
        amount: totalPrice * 100, 
        currency: "INR",
        name: "Foodyfy",
        description: "Food Order Payment",
        // 'order_id' yahan nahi hona chahiye
        handler: function (response) {
            alert("Payment Successful! ID: " + response.razorpay_payment_id);
            onClose();
        },
        prefill: {
            name: "Kashish Goswami",
            email: "kashish@example.com",
            contact: "9999999999"
        },
        theme: {
            color: "#ff4757"
        },
        modal: {
            ondismiss: function() {
                console.log("Checkout form closed");
            }
        }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();

    };
    return(
        <div className="cart-over">
            <div className="cart-modal">
                <div className="cart-header">
                    <h2>your cart({cartItems.length}items)</h2>
                    <button className="close-btn" onClick={onClose}>&times</button>
                </div>
                <div className="cart-body">
                    {cartItems.length===0?(
                        <div className="empty-cart">
                            <img src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
                            alt="emptycart" className="empty-img"/>
                            <h3>your card is empty</h3>
                            <p>Good food is always waiting for you. Go ahead, order some yummy meals!</p>
                            <button className="shop-btn" onClick={onClose}>browse menu</button>
                        </div>
                    ):(
                        cartItems.map((item,index)=>(
                            <div key={index} className="cart-item">
                                <img src={item.img} alt={item.name} className="cart-item-img"/>
                                <div className="cart-item-info">
                                    <h4>{item.name}</h4>
                                    <p>₹{item.price}</p>
                                </div>
                                <button className="remove-btn" onClick={()=>onRemove(index)}>Remove</button>
                            </div>
                        ))
                    )}
                </div>
                {cartItems.length>0&&(
                    <div className="cart-footer">
                        <h3>Total:₹{totalPrice}</h3>
                        <button className="checkout-btn" onClick={handlePayment}>checkout</button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Cartsystem;