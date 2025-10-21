import styled from "styled-components";
import { Pencil } from "lucide-react";
import type { Product } from "../types";


const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Label = styled.label`
  font-weight: 600;
  font-size: 0.9rem;
`;

const Input = styled.input`
  width: 100%;
  height: 42px;
  padding: 0 0.75rem;
  border: 1px solid #e6e6e6;
  border-radius: 10px;
  font-size: 0.95rem;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 95px;
  padding: 0.75rem;
  border: 1px solid #e6e6e6;
  border-radius: 10px;
  font-size: 0.95rem;
  resize: vertical;
`;

const Select = styled.select`
  width: 100%;
  height: 42px;
  padding: 0 0.75rem;
  border: 1px solid #e6e6e6;
  border-radius: 10px;
  font-size: 0.95rem;
`;

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const SwitchInput = styled.input.attrs({ type: "checkbox" })`
  width: 46px;
  height: 26px;
  appearance: none;
  background: #dcdcdc;
  border-radius: 26px;
  position: relative;
  cursor: pointer;
  transition: 0.2s;
  &:checked {
    background: #4caf50;
  }
  &::after {
    content: "";
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    position: absolute;
    top: 3px;
    left: 3px;
    transition: 0.2s;
  }
  &:checked::after {
    left: 23px;
  }
`;

const SaveButton = styled.button`
  background: #ff7a00;
  color: #fff;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  padding: 0.85rem 1rem;
  cursor: pointer;
  &:hover {
    opacity: 0.95;
  }
`;

const ImageBox = styled.div`
  width: 180px;
  height: 180px;
  border: 1px solid #eee;
  border-radius: 12px;
  display: grid;
  place-items: center;
  overflow: hidden;
  position: relative;
`;

const EditBadge = styled.label`
  position: absolute;
  right: 10px;
  bottom: 10px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #ff7a00;
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
`;


interface EditProps {
  product: Product;
  setProduct: (p: Product) => void;
  onSave: () => void;
}


export default function Edit({ product, setProduct, onSave }: EditProps) {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const preview = URL.createObjectURL(file);
      setProduct({ ...product, image: preview });
      
    }
  };

  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault();
        onSave();
      }}
    >
      <Field>
        <Label>Foto do Produto</Label>
        <ImageBox>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
          <EditBadge htmlFor="imageUpload">
            <Pencil size={18} />
          </EditBadge>
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleImageChange}
          />
        </ImageBox>
      </Field>

      <Field>
        <Label>Nome do Produto</Label>
        <Input
          value={product.name}
          onChange={(e) => setProduct({ ...product, name: e.target.value })}
        />
      </Field>

      <Field>
        <Label>Descrição</Label>
        <TextArea
          value={product.description}
          onChange={(e) =>
            setProduct({ ...product, description: e.target.value })
          }
        />
      </Field>

      <TwoCol>
        <Field>
          <Label>Categoria</Label>
          <Select
            value={product.category ?? "Donuts"}
            onChange={(e) =>
              setProduct({ ...product, category: e.target.value })
            }
          >
            <option>Donuts</option>
            <option>Padaria</option>
            <option>Combos</option>
          </Select>
        </Field>

        <Field>
          <Label>Un. de Medida</Label>
          <Select
            value={product.unit ?? "Unidade"}
            onChange={(e) => setProduct({ ...product, unit: e.target.value })}
          >
            <option>Unidade</option>
            <option>Caixa</option>
          </Select>
        </Field>
      </TwoCol>

      <TwoCol>
        <Field>
          <Label>Preço</Label>
          <Input
            type="number"
            step="0.01"
            value={product.price}
            onChange={(e) =>
              setProduct({
                ...product,
                price: parseFloat(e.target.value || "0"),
              })
            }
          />
        </Field>

        <Field>
          <Label>% de desconto</Label>
          <Input
            type="number"
            step="1"
            value={product.discountPercent ?? 0}
            onChange={(e) =>
              setProduct({
                ...product,
                discountPercent: parseFloat(e.target.value || "0"),
              })
            }
          />
        </Field>
      </TwoCol>

      <Field>
        <Label>Ativo/Inativo</Label>
        <ToggleRow>
          <SwitchInput
            checked={product.active ?? true}
            onChange={(e) =>
              setProduct({ ...product, active: e.target.checked })
            }
          />
        </ToggleRow>
      </Field>

      <SaveButton type="submit">Salvar Alterações</SaveButton>
    </Form>
  );
}
