# CineReview - Proyecto Angular

Este proyecto fue generado con [Angular CLI](https://github.com/angular/angular-cli) versión 17.3.17.

## Descripción

CineReview es una aplicación web desarrollada en Angular para explorar y descubrir películas. Utiliza la API de The Movie Database (TMDB) para obtener información detallada de películas, incluyendo reseñas, reparto, galerías y más.

## Características

- 🎬 **Página de Inicio**: Listado de películas populares con búsqueda y filtros
- 📝 **Página de Detalle**: Información completa de cada película con reparto y galería
- 📧 **Página de Contacto**: Formulario para contactar al equipo
- 🎨 **Diseño Responsive**: Adaptado para móviles, tablets y desktop
- ⚡ **Routing**: Navegación entre páginas con Angular Router

## Servidor de Desarrollo

Ejecuta `ng serve` para iniciar el servidor de desarrollo. Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente si cambias alguno de los archivos fuente.

## Generación de Componentes

Ejecuta `ng generate component nombre-componente` para generar un nuevo componente. También puedes usar `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Compilación

Ejecuta `ng build` para compilar el proyecto. Los archivos compilados se almacenarán en el directorio `dist/`.

## Ejecutar Pruebas Unitarias

Ejecuta `ng test` para ejecutar las pruebas unitarias mediante [Karma](https://karma-runner.github.io).

## Ejecutar Pruebas End-to-End

Ejecuta `ng e2e` para ejecutar las pruebas end-to-end mediante una plataforma de tu elección. Para usar este comando, primero necesitas agregar un paquete que implemente capacidades de pruebas end-to-end.

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── home/          # Página principal
│   │   ├── movie-detail/  # Detalle de película
│   │   ├── contacto/      # Página de contacto
│   │   ├── navbar/        # Barra de navegación
│   │   └── footer/        # Pie de página
│   ├── services/
│   │   └── movies.service.ts  # Servicio para API de películas
│   └── app.routes.ts      # Configuración de rutas
└── styles.scss            # Estilos globales
```

## Tecnologías Utilizadas

- Angular 17
- TypeScript
- Bootstrap 5
- RxJS
- The Movie Database (TMDB) API

## Ayuda Adicional

Para obtener más ayuda sobre Angular CLI, usa `ng help` o visita la página [Angular CLI Overview and Command Reference](https://angular.io/cli).

## Autor

Desarrollado por Andrés Fonseca
