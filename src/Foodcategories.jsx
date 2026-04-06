const Foodcategories=({categories,onSelectCategory,activeCategory})=>{
    return(
        <div className="categories-section">
            <h2 className="section-title">Inspiration for your first order</h2>
            <div className="categories-list">
                {
                    categories.map((cat)=>(
                        <div key={cat.id} className={`categories-item ${activeCategory===cat.name?'active':''}`}
                        onClick={()=>onSelectCategory(cat.name)}>
                            <div className="category-img-wrapper">
                                <img src={cat.img} alt={cat.name}/>
                            </div>
                            <p>{cat.name}</p>
                        </div>
                    ))
                }

            </div>

        </div>
    )
}

export default Foodcategories;