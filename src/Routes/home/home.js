import Products from '../listOfProducts';
import './home.css'
import Navbar from '../navbar/navbar';
import { useNavigate } from 'react-router-dom';


// Array of luxury gradient color pairs
const luxuryGradients = [
    ['#3a4a5b', '#1e2b37'], // Deep navy
    ['#c9a66b', '#8c6e3d'], // Gold
    ['#4b6b7e', '#2c3e50'], // Steel blue
    ['#7a5c58', '#4a302d'], // Burgundy
    ['#5d5d5d', '#2c2c2c'], // Charcoal
    ['#6b5b95', '#3d2c6d'], // Royal purple
    ['#4a6b7d', '#2a4b6d'], // Deep teal
    ['#a67c52', '#6d4c2a'], // Bronze
    ['#556b79', '#2d3d4a'], // Slate
    ['#9d7e79', '#6d4d48'], // Rosewood
    ['#5b7687', '#2d4757'], // Marine
    ['#b38b6d', '#7a5a3a']  // Copper
];


const Home = () => {
    const navigate = useNavigate();

    const handleProductClick=(id)=>{
        navigate(`/product/${id}`);
    }
    

    return (

        <div><Navbar />
            <div className="products-container">

                {Products.map((product, index) => {
                    // Cycle through gradients or generate random ones
                    const gradientIndex = index % luxuryGradients.length;
                    const [color1, color2] = luxuryGradients[gradientIndex];

                    return (
                        
                            <div
                                onClick={() => handleProductClick(product.id)} 
                                className="product-card"
                                key={product.id}
                                style={{
                                    '--order': index,
                                    '--card-gradient': `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`
                                }}
                            >
                                <img src={product.img} alt={product.name} />
                                <p>{product.name}</p>
                                <h2>${product.price.toLocaleString()}</h2>
                            </div>
                    );
                })}
            </div>
        </div>
    );

}
export default Home
