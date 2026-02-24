import { MOCK_INVENTORY } from "./mockData";

// Simulación de persistencia en memoria (se reinicia al recargar)
let inventoryStore = [...MOCK_INVENTORY];

export async function getInventory() {
  // Simular delay de red
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...inventoryStore]);
    }, 500);
  });
}

export async function updateStock(id, quantityUsed) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const itemIndex = inventoryStore.findIndex((item) => item.id === id);
      if (itemIndex === -1) {
        reject(new Error("Item no encontrado"));
        return;
      }

      const item = inventoryStore[itemIndex];
      const newQuantity = item.quantity - quantityUsed;

      if (newQuantity < 0) {
        reject(new Error("Stock insuficiente"));
        return;
      }

      inventoryStore[itemIndex] = {
        ...item,
        quantity: newQuantity,
        lastUpdated: new Date().toISOString().split("T")[0],
      };

      resolve(inventoryStore[itemIndex]);
    }, 500);
  });
}
