import test, { Page,expect } from "@playwright/test";
import { assert } from "console";

// test.beforeEach('before each suite method',async({ page }) => {
//     await page.goto("http://localhost:4200/");
// });
// test.describe('test suite 1', ()=>{
// test.beforeEach('before each steps method',async({page})=>{
//         await page.getByText("Forms").click()
//     })

// test("First test", async ({ page }) => {
//     await page.getByText('Form Layouts').click()
// })
// test('navigate to date picker', async({page})=>{
//     await page.getByText('Datepicker').click()
// })
// })
test.beforeEach(async ({ page}) => {
    await page.goto("http://localhost:4200/"); 
    await page.getByText("Forms").click()
    await page.getByText('Form Layouts').click()

})

// test('locator syntax test', async ({ page}) =>{
    //by tag
    // await page.locator('input').first().click()

    //by id
    // await page.locator("#inputEmail1").click()

    //by class
    // await page.locator(".shape-rectangle").last().click()

    //by class full value
    // page.locator("input-full-width size-medium status-basic shape-rectangle nb-transition")

    //by attribute
    // await page.locator("[placeholder='Email']").first().click()

    //by mutilple attribute
    // await page.locator('input[placeholder="Email"][ng-reflect-full-width]').click()

    //by xpath- not recomended inplaywright
    // page.locator('//*[@type="email"]')

    //by text contains
    // await page.locator(':text("Using")').click()

    // by text exact
    // await page.locator(':text-is("Basic form")').click()
// })

test('user facing locators', async({ page }) =>{
// await page.getByRole('textbox',{name:"Email"}).first().click()
// await page.getByRole('button',{name:"SUBMIT"}).nth(0).click()
// await page.locator('nb-card').filter({ hasText: 'Basic formEmail' }).getByRole('button').click()
// await page.getByText('Option 2').click()
// const locator =page.getByLabel('Email').first()
// await locator.pressSequentially('hello world')
// await page.getByLabel('Password').first().fill('test123')
// await page.getByPlaceholder('Recipients').fill('JegdeeshChandran')
// await page.getByTitle('IoT Dashboard').click()
// await page.getByTitle('Datepicker').click()
// await page.getAttribute('nb-card','title').then(value => console.log(value))
// await page.getByAltText('')

})

test("Child elememnt test", async ({ page }) =>{
    
    // await page.locator("nb-card-body nb-radio :text-is('Option 2')").click()
        // await page.locator("nb-card-body nb-checkbox span").click()
        // await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 1")').click()
        // await page.locator('nb-card').getByRole('button').click()
    // await page.locator('nb-card').filter({ hasText: 'Using the' }).getByRole('button').click()
    // page.on('dialog', dialog => dialog.accept())    
    
})

test('Parent element test', async ({ page }) =>{

    // await page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('textbox').first().click()

    // await page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('button').first().click()

    // await page.locator('nb-card', {has:page.locator('inner-circle')}).getByText('Option 1').click()
    // await page.locator('nb-card').filter({hasText:'Horizontal form'}).getByRole('button').click()  

})

test('Simplictcation of steps', async ({ page }) =>{

    const basicForm=page.locator('nb-card').filter({hasText:'Basic form'})
    const email_Id=basicForm.getByRole('textbox',{name:'Email address'})
    const password=basicForm.getByRole('textbox',{name:'Password'})

    await email_Id.fill('hello123@gmail.com')
    await password.type('Joykong')
    await basicForm.getByRole('button').click()
    await expect(email_Id).toHaveValue('hello123@gmail.com')
})
test("retrieving text and attributes", async ({ page }) =>{

    const basicForm = await page.locator('nb-card').filter({hasText:'Basic form'})
    const email_Value = await basicForm.locator('button').textContent()
    console.log('The value of the e mail field is\t'+email_Value)
    expect(email_Value).toEqual('Submit')

    const radioButtons = await page.locator('nb-radio')
    const allTextContents = await radioButtons.allTextContents()
    expect(allTextContents).toContain('Option 2')

    const email= basicForm.getByRole('textbox',{name:'Email'})  
    await email.fill('hello123@gmail.com')
    const inputValue = await email.inputValue()
    expect(inputValue).toEqual('hello123@gmail.com')
    const attributeVal = await email.getAttribute('placeholder')
    expect(attributeVal).toEqual('Email')

    //Assertions:
    // 1.General assertion
    const a=10
    expect(a).toEqual(10)

    // 2. Locator assertion
    await expect(basicForm).toContainText('formEmail')

    // 3.soft assertion    
    const butt=basicForm.getByRole('button')
    expect.soft(butt).toHaveText('Submit')
    await butt.click()

})
