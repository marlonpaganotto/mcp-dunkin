import { useState, useEffect } from "react";
import styled from "styled-components";
import { useDropzone } from "react-dropzone";
import Modal from "./Modal";
import { createCoupon } from "../services/api";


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

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const SwitchRow = styled.div`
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

const Dropzone = styled.div<{ $isDragActive: boolean }>`
  border: 2px dashed
    ${({ $isDragActive }) => ($isDragActive ? "#ff7a00" : "#ccc")};
  padding: 20px;
  text-align: center;
  border-radius: 8px;
  cursor: pointer;
  background: ${({ $isDragActive }) =>
    $isDragActive ? "#fff6f0" : "transparent"};
`;

const ImagePreview = styled.div`
  margin-top: 0.5rem;
  img {
    max-width: 120px;
    border-radius: 8px;
  }
`;


interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
}


export default function AddProductModal({ open, onClose }: AddProductModalProps) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: 0,
    discountPercent: 0,
    active: true,
    image: "",
  });
  const [file, setFile] = useState<File | null>(null);

  
  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "price" || name === "discountPercent" ? Number(value) : value,
    }));
  }

  
  function handleCheckboxChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: checked }));
  }

  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
    onDrop: (accepted) => {
      if (accepted && accepted.length > 0) {
        const newFile = accepted[0];
        setFile(newFile);
        const preview = URL.createObjectURL(newFile);
        setForm((prev) => ({ ...prev, image: preview }));
      }
    },
  });

  
  useEffect(() => {
    return () => {
      if (form.image.startsWith("blob:")) {
        URL.revokeObjectURL(form.image);
      }
    };
  }, [form.image]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", String(form.price));
      formData.append("discountPercent", String(form.discountPercent));
      formData.append("active", String(form.active));
      if (file) {
        formData.append("image", file); // 📸 imagem real
      }

      const coupon = await createCoupon(formData);

      console.log("✅ Cupom criado:", coupon);
      alert("Cupom criado com sucesso!");
      onClose();

      // reset form
      setForm({
        name: "",
        description: "",
        price: 0,
        discountPercent: 0,
        active: true,
        image: "",
      });
      setFile(null);
    } catch (err) {
      console.error(err);
      alert("Erro ao criar cupom");
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Adicionar Cupom" width="480px">
      <Form onSubmit={handleSave}>
        <Field>
          <Label>Nome do Produto</Label>
          <Input name="name" value={form.name} onChange={handleInputChange} />
        </Field>

        <Field>
          <Label>Descrição</Label>
          <TextArea
            name="description"
            value={form.description}
            onChange={handleInputChange}
          />
        </Field>

        <TwoCol>
          <Field>
            <Label>Preço</Label>
            <Input
              type="number"
              name="price"
              value={form.price}
              onChange={handleInputChange}
            />
          </Field>

          <Field>
            <Label>% de desconto</Label>
            <Input
              type="number"
              name="discountPercent"
              value={form.discountPercent}
              onChange={handleInputChange}
            />
          </Field>
        </TwoCol>

        <Field>
          <Label>Status</Label>
          <SwitchRow>
            <SwitchInput
              checked={form.active}
              name="active"
              onChange={handleCheckboxChange}
            />
            {form.active ? "Ativo" : "Inativo"}
          </SwitchRow>
        </Field>

        <Field>
          <Label>Imagem</Label>
          <Dropzone {...getRootProps()} $isDragActive={isDragActive}>
            <input {...getInputProps()} />
            {file ? (
              <p>📸 {file.name}</p>
            ) : isDragActive ? (
              <p>Solte a imagem aqui...</p>
            ) : (
              <p>Arraste ou clique para adicionar uma imagem</p>
            )}
          </Dropzone>
          {form.image && (
            <ImagePreview>
              <img src={form.image} alt="Preview" />
            </ImagePreview>
          )}
        </Field>

        <SaveButton type="submit">Salvar</SaveButton>
      </Form>
    </Modal>
  );
}
