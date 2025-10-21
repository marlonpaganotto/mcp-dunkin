import styled from "styled-components";
import Sidebar from "../components/Sidebar";

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
  background-color: #f8f8f8;
`;

const Content = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
`;

const Card = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  max-width: 600px;
`;

const Info = styled.p`
  font-size: 1rem;
  margin: 0.5rem 0;
  color: #444;

  strong {
    color: #222;
  }
`;

export default function Profile() {
  return (
    <Wrapper>
      <Sidebar />
      <Content>
        <Title>Perfil do Usuário</Title>
        <Card>
          <Info>
            <strong>Nome:</strong> Usuário Teste
          </Info>
          <Info>
            <strong>Email:</strong> usuario@teste.com
          </Info>
          <Info>
            <strong>Status:</strong> Ativo
          </Info>
        </Card>
      </Content>
    </Wrapper>
  );
}
