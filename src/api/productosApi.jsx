export const getProducts = async () => {
  const response = await fetch("https://68fe3c397c700772bb133985.mockapi.io/api/v1/productos");
  if (!response.ok) throw new Error("Error al obtener los productos");
  return await response.json();
};

  