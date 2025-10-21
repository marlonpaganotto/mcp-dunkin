import styled from "styled-components";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import Modal from "../components/Modal";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import AddProductModal from "../components/AddProductModal";
import View from "../components/View";
import Edit from "../components/Edit";
import type { Product } from "../types";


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
  padding-bottom: 0.5rem;
`;
const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
`;

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editForm, setEditForm] = useState<Product | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit">("view");

  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "");

  const filteredProducts = useMemo(
    () =>
      products
        .filter((p) => p.active) 
        .filter((p) =>
          normalize(`${p.name} ${p.description}`).includes(normalize(search))
        ),
    [products, search]
  );

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        const normalized = data.map((p: any) => ({
          ...p,
          price: Number(p.price) || 0,
          finalPrice:
            p.finalPrice !== undefined
              ? Number(p.finalPrice)
              : Number(p.price) || 0,
        }));
        setProducts(normalized);
      })
      .catch((err) => console.error("Erro ao carregar produtos:", err));
  }, []);

  useEffect(() => {
    setEditForm(selectedProduct ? { ...selectedProduct } : null);
  }, [selectedProduct]);

  const openView = (p: Product) => {
    setSelectedProduct(p);
    setEditForm({ ...p });
    setModalMode("view");
  };

  const openEdit = (p: Product) => {
    setSelectedProduct(p);
    setEditForm({ ...p });
    setModalMode("edit");
  };

  return (
    <Container>
      <Sidebar />

      <Content>
        <Header>
          <Title>Produtos</Title>
          <SearchBar
            value={search}
            onChange={setSearch}
            onCreate={() => setOpen(true)}
          />
        </Header>

        <Title>Cupons Ativos</Title>

        <ProductGrid>
          {filteredProducts.map((p) => (
            <ProductCard
              key={p.id}
              image={p.image}
              name={p.name}
              price={Number(p.price)} // garante número
              priceFinal={p.priceFinal ? Number(p.priceFinal) : undefined}
              discountPercent={
                p.discountPercent ? Number(p.discountPercent) : undefined
              }
              description={p.description}
              onView={() => openView(p)}
              onEdit={() => openEdit(p)}
            />
          ))}
        </ProductGrid>

        <AddProductModal open={open} onClose={() => setOpen(false)} />

        {/* Modal View/Edit */}
        <Modal
          open={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          title={modalMode === "view" ? "Visualizar Produto" : "Editar Produto"}
          width="50vw"
        >
          {editForm &&
            (modalMode === "view" ? (
              <View product={editForm} />
            ) : (
              <Edit
                product={editForm}
                setProduct={setEditForm}
                onSave={() => {
                  setProducts((prev) =>
                    prev.map((it) => (it.id === editForm.id ? editForm : it))
                  );
                  setSelectedProduct(null);
                }}
              />
            ))}
        </Modal>
      </Content>
    </Container>
  );
}
