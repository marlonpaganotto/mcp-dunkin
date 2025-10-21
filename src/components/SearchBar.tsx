import styled from "styled-components";
import { Search } from "lucide-react";

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1rem;
`;

const Wrap = styled.div`
  position: relative;
  flex: 1;
`;

const SearchIcon = styled(Search)`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  opacity: 0.6;
`;

const Input = styled.input`
  width: 100%;
  height: 42px;
  padding: 0 0.75rem 0 2.25rem;
  border: 1px solid #e6e6e6;
  border-radius: 10px;
  background: #fff;
  outline: none;
  font-size: 0.95rem;
  &:focus {
    border-color: #ff7a00;
    box-shadow: 0 0 0 2px rgba(255, 122, 0, 0.12);
  }
`;
const AddButton = styled.button`
  background: #ff7a00;
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  border: none;
  border-radius: 12px;
  padding: 0.85rem 1.5rem;
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    opacity: 0.9;
  }
`;




interface Props {
  value: string;
  onChange: (value: string) => void;
  onCreate: () => void;
}

export default function SearchBar({ value, onChange, onCreate }: Props) {
  return (
    <Row>
      <Wrap>
        <SearchIcon size={18} />
        <Input
          placeholder="Buscar produtos..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </Wrap>
      <AddButton onClick={onCreate}>Criar Cupom</AddButton>
    </Row>
  );
}
