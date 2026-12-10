
import { Link } from "react-router-dom";
import "./Categories.css";

const categories = [
    {
        id: 1,
        name: "Electronics",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500"
    },
    {
        id: 2,
        name: "Fashion & Style",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500"
    },
    {
        id: 3,
        name: "Home & Kitchen",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
    },
    {
        id: 4,
        name: "Sports",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500"
    },
    {
        id: 5,
        name: "Beauty",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
    },
    {
        id: 6,
        name: "Books & Stationery",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500"
    }
];

function Categories() {

    return (
        <div className="categories-page">

            <div className="categories-heading">
                <h1>Explore Categories</h1>
                <p>Find your favourite products in one place.</p>
            </div>

            <div className="categories-grid">

                {categories.map((category) => (

                    <Link
                        to="/Products"
                        className="category-card"
                        key={category.id}
                    >

                        <img src={category.image} alt={category.name} />

                        <div className="category-info">
                            <h3>{category.name}</h3>
                            <span>Explore Now →</span>
                        </div>

                    </Link>

                ))}

            </div>

        </div>
    );
}

export default Categories;
