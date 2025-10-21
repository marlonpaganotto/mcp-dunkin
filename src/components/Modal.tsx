import React, { useEffect } from "react";
import styled from "styled-components";
import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  width?: string;
  children: React.ReactNode;
};

const Backdrop = styled.div<{ open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.24);
  opacity: ${({ open }) => (open ? 1 : 0)};
  pointer-events: ${({ open }) => (open ? "auto" : "none")};
  transition: opacity .2s ease;
  z-index: 999;
`;

const Panel = styled.aside<{ open: boolean; width?: string }>`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: ${({ width }) => width || "50vw"};
  max-width: 720px;
  background: #fff;
  box-shadow: -2px 0 16px rgba(0,0,0,.1);
  transform: translateX(${({ open }) => (open ? "0%" : "100%")});
  transition: transform .25s ease;
  display: flex;
  flex-direction: column;
  z-index: 1000;
  border-top-left-radius: 16px;
  border-bottom-left-radius: 16px;
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #eee;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
`;

const CloseButton = styled.button`
  border: none;
  background: transparent;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  cursor: pointer;
  &:hover { background: #f4f4f4; }
`;

const Body = styled.div`
  padding: 1rem 1.25rem 1.25rem;
  overflow: auto;
  flex: 1;
`;

const Modal: React.FC<ModalProps> = ({ open, onClose, title, width, children }) => {
  
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = original;
    };
  }, [open, onClose]);

  return (
    <>
      <Backdrop open={open} onClick={onClose} />
      <Panel role="dialog" aria-modal="true" open={open} width={width} onClick={(e) => e.stopPropagation()}>
        <Header>
          <Title>{title}</Title>
          <CloseButton onClick={onClose} aria-label="Fechar">
            <X size={20} />
          </CloseButton>
        </Header>
        <Body>{children}</Body>
      </Panel>
    </>
  );
};

export default Modal;
