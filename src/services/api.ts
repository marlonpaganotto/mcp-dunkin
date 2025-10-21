export const API_URL = "http://localhost:3000";


export async function getProducts() {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error("Erro ao buscar produtos");
  return res.json();
}


export async function getProduct(id: number) {
  const res = await fetch(`${API_URL}/products/${id}`);
  if (!res.ok) throw new Error("Produto não encontrado");
  return res.json();
}


export async function createCoupon(data: FormData) {
  const response = await fetch(`${API_URL}/api/coupons`, {
    method: "POST",
    body: data, 
  });

  if (!response.ok) {
    throw new Error("Erro ao criar cupom");
  }

  return response.json();
}
