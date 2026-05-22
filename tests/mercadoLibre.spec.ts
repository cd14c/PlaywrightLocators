import { test, firefox, BrowserContext, expect } from "@playwright/test";

test.describe("MercadoLibre", () => {
    test("should locate the elements in the website", async ({ }) => {
        const browser = await firefox.launch();
        const context: BrowserContext = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://www.mercadolibre.com.mx", { waitUntil: 'load', timeout: 60000 });
        //page.getByRole()
        let count = await page.getByRole('link', { name: /Mis compras/i }).count();
        if (count > 0) {
            console.log('El elemento "Mis compras" está presente en la página.');
            count = 0;
        }
        //page.getByTestId()
        count = await page.getByTestId('thb-double-container').count();
        if (count > 0) {
            console.log('El elemento con test ID "thb-double-container" está presente en la página.');
            count = 0;
        }
        //page.getByAltText()
        count = await page.getByAltText('YA VIENEN LAS OFERTAS').count();
        if (count > 0) {
            console.log('El elemento con texto "YA VIENEN LAS OFERTAS" está presente en la página.');
            count = 0;
        }
        //page.getByText()
        count = await page.getByText('Categorías con descuento').count();
        if (count > 0) {
            console.log('El elemento con texto "Categorías con descuento" está presente en la página.');
            count = 0;
        }
        //page.getByLabel() 
        count = await page.getByLabel('Ingresa lo que quieras encontrar').count();
        if (count > 0) {
            console.log('El elemento con etiqueta "Ingresa lo que quieras encontrar" está presente en la página.');
            count = 0;
        }
        //page.getByPlaceholder()
        count = await page.getByPlaceholder('Buscar productos, marcas y más…').count();
        if (count > 0) {
            console.log('El elemento con placeholder "Buscar productos, marcas y más…" está presente en la página.');
            count = 0;
        }
        //page.getByTitle()
        count = await page.getByTitle('Carrito').count();
        if (count > 0) {
            console.log('El elemento con título "Carrito" está presente en la página.');
            count = 0;
        }
        await browser.close();
    })
})