import styled from "styled-components";
import { Eye, Pencil } from "lucide-react";

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  priceFinal?: number; 
  discountPercent?: number; 
  description: string;
  onView: () => void;
  onEdit: () => void;
}

const Card = styled.div`
  background: white;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const TopSection = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: center;
`;

const ProductImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`;

const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const ProductName = styled.h3`
  font-size: 1rem;
  font-weight: bold;
  margin: 0;
`;

const ProductDescription = styled.p`
  font-size: 0.85rem;
  color: #555;
  margin: 0.25rem 0 0;
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ProductPrice = styled.div`
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 8px;

  .old {
    text-decoration: line-through;
    color: #999;
    font-size: 0.9rem;
  }

  .final {
    font-weight: bold;
    color: #ff7a00;
    font-size: 1.1rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const IconButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: none;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #ddd;
  }

  svg {
    width: 18px;
    height: 18px;
    color: #333;
  }
`;

export default function ProductCard({
  image,
  name,
  price,
  priceFinal,
  discountPercent,
  description,
  onView,
  onEdit,
}: ProductCardProps) {
  return (
    <Card>
      <TopSection>
        <ProductImage src={image} alt={name} />
        <Info>
          <ProductName>{name}</ProductName>
          <ProductDescription>{description}</ProductDescription>
        </Info>
      </TopSection>

      <Footer>
        <ProductPrice>
          {discountPercent && discountPercent > 0 ? (
            <>
              <span
                style={{
                  textDecoration: "line-through",
                  color: "#999",
                  fontSize: "0.9rem",
                }}
              >
                R$ {Number(price).toFixed(2)}
              </span>
              <span
                style={{
                  marginLeft: "8px",
                  color: "#ff7a00",
                  fontWeight: "bold",
                }}
              >
                R$ {Number(priceFinal ?? price).toFixed(2)}
              </span>
            </>
          ) : (
            <span>R$ {Number(price).toFixed(2)}</span>
          )}
        </ProductPrice>

        <ButtonGroup>
          <IconButton onClick={onView}>
            <Eye />
          </IconButton>
          <IconButton onClick={onEdit}>
            <Pencil />
          </IconButton>
        </ButtonGroup>
      </Footer>
    </Card>
  );
}
