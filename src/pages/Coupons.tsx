import { useEffect, useState } from "react";
import styled from "styled-components";
import ProductCard from "../components/ProductCard";
import Sidebar from "../components/Sidebar";
import type { Product } from "../types";
import { AlertTriangle } from "lucide-react";

/* ---------- Layout ---------- */
const Container = styled.div`
  display: flex;
  height: 100vh;
  width: 100%;
  background-color: #f8f8f8;
`;

const Content = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
`;

const Header = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
`;

/* ---------- Wrapper para mostrar se está inativo ---------- */
const CardWrapper = styled.div`
  position: relative;
`;

const InactiveBadge = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  background: #ff3b30;
  color: white;
  padding: 4px 6px;
  border-radius: 6px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export default function Coupons() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Erro ao carregar produtos:", err));
  }, []);

  return (
    <Container>
      <Sidebar />

      <Content>
        <Header>
          <Title>Todos os Cupons</Title>
        </Header>

        <ProductGrid>
          {products.map((p) => (
            <CardWrapper key={p.id}>
              <ProductCard
                image={p.image}
                name={p.name}
                price={Number(p.price)}
                priceFinal={Number(p.priceFinal)}
                discountPercent={p.discountPercent}
                description={p.description}
                onView={() => {}}
                onEdit={() => {}}
              />

              {!p.active && (
                <InactiveBadge>
                  <AlertTriangle size={14} />
                  Inativo
                </InactiveBadge>
              )}
            </CardWrapper>
          ))}
        </ProductGrid>
      </Content>
    </Container>
  );
}
