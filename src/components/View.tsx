import styled from "styled-components";
import type { Product } from "../types";


const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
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
  background: #f9f9f9;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 95px;
  padding: 0.75rem;
  border: 1px solid #e6e6e6;
  border-radius: 10px;
  font-size: 0.95rem;
  background: #f9f9f9;
  resize: none;
`;

const Select = styled.select`
  width: 100%;
  height: 42px;
  padding: 0 0.75rem;
  border: 1px solid #e6e6e6;
  border-radius: 10px;
  font-size: 0.95rem;
  background: #f9f9f9;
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
  cursor: not-allowed;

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


interface ViewProps {
  product: Product;
}

export default function View({ product }: ViewProps) {
  
  const price = Number(product.price);
  const discount = Number(product.discountPercent ?? 0);

  return (
    <>
      <Field>
        <Label>Foto do Produto</Label>
        <ImageBox>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </ImageBox>
      </Field>

      <Field>
        <Label>Nome do Produto</Label>
        <Input disabled value={product.name} />
      </Field>

      <Field>
        <Label>Descrição</Label>
        <TextArea disabled value={product.description} />
      </Field>

      <TwoCol>
        <Field>
          <Label>Categoria</Label>
          <Select disabled value={product.category ?? "Donuts"}>
            <option>Donuts</option>
            <option>Padaria</option>
            <option>Combos</option>
          </Select>
        </Field>

        <Field>
          <Label>Un. de Medida</Label>
          <Select disabled value={product.unit ?? "Unidade"}>
            <option>Unidade</option>
            <option>Caixa</option>
          </Select>
        </Field>
      </TwoCol>

      <TwoCol>
        <Field>
          <Label>Preço</Label>
          <Input disabled type="text" value={`R$ ${price.toFixed(2)}`} />
        </Field>

        <Field>
          <Label>% de desconto</Label>
          <Input disabled type="text" value={`${discount}%`} />
        </Field>
      </TwoCol>

      <Field>
        <Label>Ativo/Inativo</Label>
        <ToggleRow>
          <SwitchInput disabled checked={product.active ?? true} />
        </ToggleRow>
      </Field>
    </>
  );
}
