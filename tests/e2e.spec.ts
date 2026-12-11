import { test, expect } from '@playwright/test';

// Credenciales públicas de demostración de Sauce Labs (publicadas en saucedemo.com).
const USER = 'standard_user';
const PASS = 'secret_sauce';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

// ESC-001 / CP-001 — Inicio de sesión correcto (flujo principal)
test('ESC-001 CP-001: login correcto muestra el inventario', async ({ page }) => {
  await page.getByPlaceholder('Username').fill(USER);
  await page.getByPlaceholder('Password').fill(PASS);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.locator('.title')).toHaveText('Products');
  await expect(page.locator('.inventory_item').first()).toBeVisible();
});

// ESC-002 / CP-002 — Inicio de sesión con credenciales inválidas
test('ESC-002 CP-002: login inválido muestra mensaje de error y permanece en el login', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('usuario_inexistente');
  await page.getByPlaceholder('Password').fill('clave_invalida');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('[data-test="error"]')).toHaveText(
    'Epic sadface: Username and password do not match any user in this service'
  );
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

// ESC-003 / CP-003 — Cierre de sesión
test('ESC-003 CP-003: logout regresa a la pantalla de login', async ({ page }) => {
  await page.getByPlaceholder('Username').fill(USER);
  await page.getByPlaceholder('Password').fill(PASS);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});

// ESC-004 / CP-004 — Agregar producto al carrito (el resultado no aserta precio: GAP-001)
test('ESC-004 CP-004: agregar al carrito actualiza el contador', async ({ page }) => {
  await page.getByPlaceholder('Username').fill(USER);
  await page.getByPlaceholder('Password').fill(PASS);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

// ESC-005 / CP-005 — Quitar producto del carrito
test('ESC-005 CP-005: quitar del carrito deja el contador vacío', async ({ page }) => {
  await page.getByPlaceholder('Username').fill(USER);
  await page.getByPlaceholder('Password').fill(PASS);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await page.locator('.inventory_item').first().getByRole('button', { name: 'Remove' }).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});
