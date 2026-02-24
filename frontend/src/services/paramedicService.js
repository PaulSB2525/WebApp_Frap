import { MOCK_PARAMEDICS } from "./mockData";

let paramedicStore = [...MOCK_PARAMEDICS];

export async function getParamedics() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...paramedicStore]);
    }, 500);
  });
}

export async function updateParamedicStatus(id, newStatus) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = paramedicStore.findIndex((p) => p.id === id);
      if (index === -1) {
        reject(new Error("Paramédico no encontrado"));
        return;
      }

      paramedicStore[index] = {
        ...paramedicStore[index],
        status: newStatus,
      };

      resolve(paramedicStore[index]);
    }, 500);
  });
}
