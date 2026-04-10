import{test,expect} from '@playwright/test'

test('Option button practice @regression',async ({page},testinfo) => {

await page.goto(process.env.URL)
await page.getByRole('combobox', { name: 'Search' }).click();
await page.getByText('jee mains 2026 april').click();
await page.locator('iframe[name="a-n5ync66fy98"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
await page.locator('iframe[name="c-n5ync66fy98"]').contentFrame().getByRole('button', { name: 'Skip' }).click();
await page.locator('iframe[name="c-n5ync66fy98"]').contentFrame().getByRole('button', { name: 'Skip' }).click();
await page.locator('iframe[name="c-n5ync66fy98"]').contentFrame().locator('.rc-canonical-car').click();
if (testinfo.project.name === 'Mobile') {
    await page.locator('.sidebar-toggle').click()
    
}
await page.getByRole('link',{name:'Forms'}).click()
await page.getByTitle('Form Layouts').click()

const basicForm = page.locator('nb-card').filter({ hasText: 'Using the Grid'})

// await basicForm.locator('.native-input visually-hidden').check({force:true})
    await basicForm.getByLabel('Option 1').click({force:true})
    const status =  await basicForm.getByLabel('Option 1').isChecked()
    expect(status).toBeTruthy()
    const status1 =  await basicForm.getByRole('radio', { name: 'Option 2' }).isChecked()
    expect(status1).toBeFalsy() // or toBeTruthy()
})