# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Imágenes en React

La forma más común es pasar la imagen como una prop desde App-jsx, sin embargo una incognita que nos hemos de plantear antes de insertar cualquier imagen a algún
componente react es si es que el componente siempre utilizará la misma imagen o dicha imagen cambiará por ser un componente reutilizable, pues si se trata de una
imagen que puede variar es por que es un componente reutilizable y la imagen se ha de utilizar como una propiedad mas del componente, para que siempre que lo
invoquemos importemos cualquier otra imagen diferente, pero si se trata de un componente cuya imagen nunca cambiará, la imagen ha de ser importada y usada en el mismo archivo donde se crea el componente.

Ejemplo de importación de imágenes desde react

| Parte 1 | Parte 2 |
|:-:|:-:|
| ![Parte 1](src/img/imagenes_react_1.jpeg) | ![Parte 2](src/img/imagenes_react_2.jpeg) |