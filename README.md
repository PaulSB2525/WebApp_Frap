# Plataforma de Registro de Accidentes - Bosque de La Primavera

Este repositorio contiene la aplicación web ("WebApp") para la gestión y registro de accidentes, estadísticas e inventario del Bosque de La Primavera.

## Tabla de Contenidos

1.  [Descripción General](#descripción-general)
2.  [Estructura del Proyecto](#estructura-del-proyecto)
3.  [Instalación y Ejecución](#instalación-y-ejecución)
4.  [Características Principales](#características-principales)
5.  [Documentación Técnica](#documentación-técnica)
6.  [Propuesta de Base de Datos](#propuesta-de-base-de-datos)

---

## Descripción General

La plataforma permite a los administradores y paramédicos visualizar reportes de incidentes, analizar estadísticas clave, gestionar el inventario de suministros médicos y coordinar al personal de rescate.

El frontend está construido con **React** (Vite), utilizando **Bootstrap 5** para la interfaz y **Chart.js** para la visualización de datos.

## Estructura del Proyecto

```bash
frontend/
├── public/          # Archivos estáticos
├── src/
│   ├── components/  # Componentes reutilizables (Charts, Layout, UI)
│   ├── pages/       # Vistas principales (Dashboard, Estadisticas, Inventario)
│   ├── services/    # Comunicación con API y manejo de datos mock
│   ├── utils/       # Funciones de utilidad y cálculo
│   ├── App.jsx      # Rutas principales
│   └── custom.css   # Estilos globales y variables de tema
```

## Instalación y Ejecución

### Prerrequisitos
- Node.js (v18 o superior)
- npm

### Pasos

1.  Clonar el repositorio.
2.  Navegar al directorio del frontend:
    ```bash
    cd frontend
    ```
3.  Instalar dependencias:
    ```bash
    npm install
    ```
4.  Ejecutar el servidor de desarrollo:
    ```bash
    npm run dev
    ```

## Características Principales

### 1. Dashboard y Estadísticas
- Visualización de KPIs (Total de Pacientes, Lesiones, Insumos).
- Gráficos interactivos de tendencias mensuales, lesiones frecuentes y demografía.
- **Filtros Avanzados:** Filtrado por rango de fechas y zona del bosque.

### 2. Gestión de Personal (Paramédicos)
- Listado de paramédicos y rescatistas.
- Visualización de estado (Disponible, En Servicio, Fuera de Servicio).
- Acceso rápido a información de contacto y certificaciones.

### 3. Sistema de Inventario
- Control de stock de suministros médicos y equipo.
- Categorización y monitoreo de niveles bajos de stock.
- Simulación de uso de insumos.

---

## Documentación Técnica

### Estilos y Tema
El proyecto utiliza un tema personalizado "Forest Tech" definido en `src/custom.css`. Las variables CSS principales son:
- `--primary-color`: Midnight Blue (#2C3E50)
- `--accent-color`: Forest Green (#27AE60)
- `--highlight-color`: Tech Blue (#2980B9)

### Servicios
La lógica de comunicación con el backend (o datos simulados) se encuentra en `src/services/`.
- `reportService.js`: Normalización y obtención de reportes de incidentes.
- `inventoryService.js`: Gestión del estado del inventario (actualmente Mock).
- `paramedicService.js`: Gestión del personal (actualmente Mock).

---

## Propuesta de Base de Datos

Para soportar las nuevas funcionalidades de Inventario y Gestión de Personal de manera persistente, se proponen las siguientes tablas en la base de datos:

### 1. Tabla: `Inventario`
Almacena el catálogo de insumos y su existencia actual.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL (PK) | Identificador único |
| `nombre` | VARCHAR(100) | Nombre del insumo |
| `cantidad` | INTEGER | Stock actual |
| `categoria` | VARCHAR(50) | Ej: Curación, Fármaco, Equipo |
| `unidad_medida` | VARCHAR(20) | Ej: Piezas, Cajas, Litros |
| `fecha_actualizacion` | TIMESTAMP | Última modificación del stock |

### 2. Tabla: `Reporte_Insumos` (Tabla Pivote)
Relaciona los insumos gastados en un reporte específico.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL (PK) | Identificador único |
| `reporte_id` | INTEGER (FK) | Relación con la tabla de Reportes |
| `insumo_id` | INTEGER (FK) | Relación con la tabla Inventario |
| `cantidad_usada` | INTEGER | Cantidad consumida en el evento |

### 3. Tabla: `Paramedicos`
Directorio del personal operativo.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL (PK) | Identificador único |
| `nombre` | VARCHAR(100) | Nombre completo |
| `numero_placa` | VARCHAR(20) | ID operativo o número de empleado |
| `estado` | ENUM | 'Disponible', 'En Servicio', 'Fuera de Servicio' |
| `ubicacion_actual` | VARCHAR(100) | Base asignada o última ubicación |
| `telefono` | VARCHAR(20) | Contacto de emergencia |
| `certificaciones` | JSON/TEXT | Lista de certificaciones (TUM-B, ACLS, etc.) |

---

**Desarrollado por:** [Tu Nombre / Equipo de Desarrollo]
