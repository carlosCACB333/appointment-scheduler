# App de Agendas y citas

## pasos para correr

1. Clonar este repositorio.
2. Instalar las dependencias con `npm install`
3. Compilar el proyecto con `npm run build`
4. Ver el resultado con `npm run preview`

## 🎯 Características Implementadas

### ✅ Gestión de Agendas

- Lista de Agendas creadas
- Crear, editar y eliminar agendas con configuración completa
- Configuración flexible: días activos, hora inicio, cantidad de citas, duración

### ✅ Sistema de Citas

- Calendario mensual con navegación entre meses y semanas
- Lista de todos las citas ordenados por fechas
- Asignación de citas con datos de cliente (nombre, teléfono, descripción)
- Eliminación de citas
- Edición de citas

### ✅ Arquitectura y Código Limpio

Principios SOLID aplicados:

- Single Responsibility: Cada componente tiene una única responsabilidad
- Separation of Concerns: Lógica de negocio en Context API, UI en componentes

Patrones de diseño:

- Context API para estado global (evita prop drilling)
- Custom Hooks para acceso limpio al contexto
- Componentes funcionales con React Hooks
- Estado inmutable con operaciones funcionales

Buenas prácticas:

- Nombres descriptivos de variables y funciones
- Código modular y reutilizable
- Manejo de errores con validaciones
- UI/UX intuitiva con feedback visual

### 📋 Funcionalidades

- Dashboard de Agendas: Lista todas las agendas con información resumida
- Formulario Inteligente: Validaciones y selección visual de días
- Calendario Interactivo: Solo permite agendar en días configurados y fechas futuras
- Vista Diaria: Muestra todos los bloques horarios con su disponibilidad
- Gestión de Citas: Crear, Editar y eliminar citas.

### 🎨 Diseño

- Tailwind CSS para un diseño moderno y responsive
- Lucide Icons para iconografía consistente
- Gradientes suaves y transiciones animadas
- Diseño responsive que funciona en móvil, tablet y desktop

### 💡 Mejoras Implementadas

- Validación de fechas pasadas (no se pueden agendar)
- Feedback visual en estados hover y activos
- Generación automática de bloques horarios
- Interfaz intuitiva con navegación clara
