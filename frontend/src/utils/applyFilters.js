export function applyFilters(data = [], filters) {
    return data.filter((r) => {
      // 🔍 Nombre
      const matchNombre = !filters.searchText || r.paciente?.nombre ?.toLowerCase().includes(filters.searchText.toLowerCase());
  
      // 👤 Género
      const matchGenero =
        !filters.genero || r.paciente?.genero === filters.genero;
  
      // 📍 Lugar
      const matchLugar =
        !filters.lugar || r.lugar === filters.lugar;
  
      // 🚑 Traslado
      const matchTraslado =
        !filters.traslado ||
        (filters.traslado === "Si" ? r.trasladoAceptado === true: r.trasladoAceptado === false);
  
      return (
        matchNombre &&
        matchGenero &&
        matchLugar &&
        matchTraslado
      );
    });
  }