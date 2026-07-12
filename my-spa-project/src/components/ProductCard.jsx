import { Link } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Button from '@mui/material/Button';
import { useCart } from '../context/CartContext';

const ProductCard = ({ id, name, price, img, onAdd }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({ id, name, price, img });
    if (onAdd) onAdd();
  };

  return (
    <div className="product-card">
      <Link to={`/product/${id}`} aria-label={`Open details for ${name}`}>
        <img src={img} alt={name} />
      </Link>
      <h3>{name}</h3>
      <p>{price}</p>

      <Button
        variant="contained"
        startIcon={<ShoppingCartIcon />}
        onClick={handleAddToCart}
        sx={{
          backgroundColor: 'black',
          borderRadius: '20px',
          '&:hover': { backgroundColor: '#b46868' },
        }}
      >
        ADD TO CART
      </Button>
    </div>
  );
};

export default ProductCard;
