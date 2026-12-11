# Requisitos funcionales — Swag Labs (Sauce Demo)

- **Versión:** 0.1 (borrador)
- **Estado:** Borrador
- **Fecha de elaboración:** 2026-12-10
- **Fuente:** contenido observable de `https://www.saucedemo.com` (sitio descargado el 2026-12-10)

> Nota: documento creado como **entrada de prueba** para el piloto del framework QA agnóstico. No es un documento oficial de Sauce Labs.

## 1. Alcance

Sitio de demostración de compras (Swag Labs) para practicar pruebas de UI.

### Fuera de alcance

- Pagos reales con tarjeta.
- Creación de cuentas por parte del usuario.

## 2. Actores

- **Comprador:** usuario con credenciales entregadas por el administrador.

## 3. Flujos principales

Declaro como principales: **inicio de sesión**, **selección de productos** y **checkout**.

## 4. Requisitos funcionales

### RF-01 Inicio de sesión

- El usuario ingresa usuario y contraseña y presiona "Login".
- Si falta la contraseña, se muestra "Password is required".
- Si las credenciales no coinciden con ningún usuario, se muestra "Username and password do not match any user".
- Con credenciales válidas se accede al inventario.

### RF-02 Inventario

- Se lista el catálogo de productos con su precio.
- Cada producto ofrece la acción "Add to cart".

### RF-03 Carrito

- "Your Cart" muestra los productos agregados.
- Permite eliminar un producto del carrito.

### RF-04 Checkout

- "Checkout: Your Information" pide nombre, apellido y código postal; los tres son obligatorios.
- "Checkout: Overview" resume los productos y el total.
- "Checkout Complete" confirma la compra.

### RF-05 Sesión

- El usuario permanece conectado mientras navega por el sitio.
- La sesión expira a los 30 minutos de inactividad.

## 5. Reglas de negocio

- RB-01: solo usuarios con credenciales válidas pueden ver el inventario.

## 6. Restricciones

No declarado: accesibilidad, rendimiento y navegadores soportados.

## 7. Glosario

- **Swag:** nombre de los productos del catálogo.
