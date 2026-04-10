import {test,expect} from "@playwright/test"
import { not } from "rxjs/internal-compatibility";

// test.describe.configure({retries:2}) // to retry failed test 2 times
// test.describe({mode:'parallel'}) // to run all tests in this suite in parallel

test.beforeEach(async({page})=>{
// await page.goto("/");
await page.goto(process.env.URL)
await page.getByRole('link',{name:'Forms'}).click()
await page.getByTitle('Form Layouts').click()
})
test.describe('all UI components test',() =>{ // to run all tests in this suite in parallel(test.describe.parallel)
    // test.describe.configure({retries:2})
test('Text box practice',async ({page}) => {
const basicForm = page.locator('nb-card').filter({ hasText: 'Using the Grid' })
// await basicForm.screenshot({path:'Screenshots/test002'})
const emailInput= await basicForm.getByRole('textbox',{name:'Email'})
emailInput.fill(process.env.USERNAME)
await page.screenshot({path:'Screenshots/test001.png'})
const passwordInput = await basicForm.getByLabel('Password').pressSequentially(process.env.PASSWORD1,{delay:500})
const optionSelection = await basicForm.getByText('Option 2').click()
const submit = await basicForm.getByRole('button',{name:'Sign in'}).click()
})
test('Option button practice',async ({page}) => {
    const basicForm = page.locator('nb-card').filter({ hasText: 'Using the Grid'})

// await basicForm.locator('.native-input visually-hidden').check({force:true})
    await basicForm.getByLabel('Option 1').click({force:true})
    const status =  await basicForm.getByLabel('Option 1').isChecked()
    expect(status).toBeTruthy()
    const status1 =  await basicForm.getByRole('radio', { name: 'Option 2' }).isChecked()
     expect(await page.locator('')).toHaveScreenshot()
    // expect(status1).toBeFalsy() // or toBeTruthy()
})

})

test('Checkbox', async({page}) => {
   await page.getByTitle('Modal & Overlays').click()
   await page.getByTitle('Toastr').click()
   
   await page.getByRole('checkbox', { name:'Hide on click'}).uncheck({force:true})
   await page.getByRole('checkbox', {name:'Prevent arising of duplicate toast'}).check({force:true})
   const status = await page.getByRole('checkbox', { name:'Hide on click'}).isChecked()
   expect(status).toBeFalsy()
   const allCheckBoxes = await page.getByRole('checkbox')
   for(let box of await allCheckBoxes.all()) {
    await box.uncheck({force:true})
    expect(await box.isChecked()).toBeFalsy()
   }
   })

   test('dropdown test', async({page}) => {
    const dropDown=await page.locator('ngx-header nb-select')
    await dropDown.click()

    const DropDownList_1 =await page.getByRole('list').locator('nb-option')
    // const DropDownList = await page.locator('nb-option-list nb-option')
    // expect(DropDownList_1).toHaveText(["Light","Dark","Cosmic","Corporate"])
    // await DropDownList_1.filter({hasText:'Cosmic'}).click()

    const colours = { 
        "light":"rgb(255, 255, 255)",
        "dark":"rgb(34, 43, 69)", 
        "cosmic":"rgb(50, 50, 89)",
        "corporate":"rgb(255, 255, 255)"
    }

    const header= page.locator('nb-layout-header')

    // expect(header).toHaveCSS('background-color','rgb(50, 50, 89)')

    for(const colour in colours)
    {
        await DropDownList_1.filter({hasText:colour}).click()
        await expect(header).toHaveCSS('background-color',colours[colour])
         await dropDown.click()
    }

   }) 

   test('Tool tip Test', async({page}) => {
    await page.getByTitle('Modal & Overlays').click()
   await page.getByTitle('Tooltip').click()

   const ToolTipLocator = page.locator('nb-card',{hasText:'Tooltip Placements'})
   await ToolTipLocator.getByRole('button',{name:'Top'}).hover()

  const tipText =  await page.locator('nb-tooltip').textContent()
  expect(tipText).toEqual('This is a tooltip')
   })

   test('Handing Dialog box',async ({page}) => {
    await page.getByTitle('Modal & Overlays').click()
//    await page.getByTitle('Dialog').click()

    // General dialog
//    const maindialog = page.locator('nb-card',{hasText:'Open Dialog'})
//    await maindialog.getByRole('button',{name:'OPEN DIALOG WITH COMPONENT'}).click()
// //    maindialog.waitFor({state:'visible'})
//     await page.locator('nb-card').getByRole('button',{name:'DISMISS DIALOG'}).click()
   })

   test('Handing Browser Dialog box',async ({page}) => {
    await page.getByTitle('Tables & Data').click()
   await page.getByTitle('Smart Table').click()
    page.on('dialog',(dialog) =>{
        expect (dialog.message()).toContain('Are you sure you want to delete?')
        dialog.accept()
    })
const arr=["mdo@gmail.com","fat@yandex.ru","snow@gmail.com"]
    const Elementdelete = await page.getByRole('table').locator('tr',{hasText:arr[1]}).locator('.nb-trash').click()
    await expect(Elementdelete ).not.toEqual('fat@yandex.ru')

   })

test('Webtable test',async ({page}) => {
     await page.getByTitle('Tables & Data').click()
   await page.getByTitle('Smart Table').click()
   const allPage= await page.getByRole('row',{name:'twitter@outlook.com'})
//    console.log(allPage)
await allPage.locator('.nb-edit').click()
await allPage.getByRole('textbox',{name:'Age'}).clear()
await allPage.getByRole('textbox',{name:'Age'}).fill('35')
await allPage.locator('.nb-checkmark').dblclick()
})

test('Webtable tes2',async ({page}) => {
//     await page.getByTitle('Tables & Data').click()
//    await page.getByTitle('Smart Table').click()
//    const ageInput =  page.locator('input-filter').getByPlaceholder('Age')
//    const allRowsContent = page.locator('tbody tr')
await page.getByTitle('Tables & Data').click()
   await page.getByTitle('Smart Table').click()

const ages =["20","38","200"]
for(let age of ages) {
   await page.locator('input-filter').getByPlaceholder('Age').clear()
   await page.locator('input-filter').getByPlaceholder('Age').fill(age)
await page.waitForTimeout(500)
   const allRowContent = page.locator('tbody tr')

   for(let row of await allRowContent.all())
   {
    const ageValue =  (await row.locator('td').last().textContent())

    if(age=='200'){
    expect(await page.getByRole('table').textContent()).toContain('No data found')
}
else{
    expect(ageValue).toEqual(age)

}
}
}
})

test('SimpleDate Picker',async ({page})=>{
    await page.getByTitle('Forms').click()
    await page.getByText('Datepicker').click()
    await page.locator('nb-card').getByRole('textbox',{name:'Form Picker'}).click()
    // await page.locator('nb-card').getByRole('textbox',{name:'Form Picker'}).fill("Apr 15,2028")

    let date = new Date()
    date.setDate(date.getDate()+259)

    let expectedDate= date.getDate().toString()
    let expectedYear = date.getFullYear()
    let expectedMonthShort = date.toLocaleString('en-us',{month:'short'})
    let expectedMonthLong = date.toLocaleString('en-us',{month:'long'})

    let inputDate= `${expectedMonthShort} ${expectedDate} ${expectedYear}`    
    console.log(inputDate)
    let verifyDate = ` ${expectedMonthLong} ${expectedYear} `  

    let actualDate= await page.locator('nb-calendar-view-mode').getByRole('button').textContent()
    await page.locator('nb-card').getByRole('textbox',{name:'Form Picker'}).fill(inputDate)

    while(!actualDate.includes(verifyDate))
    {
        await page.locator('nb-calendar-pageable-navigation ["data-name="chevron-right"]').click()
            actualDate= await page.locator('nb-calendar-view-mode').textContent()
    }
    await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate,{exact:true}).click()
    expect(actualDate).toContain(verifyDate)
    
})

test('Sliding window',async({page})=>{
    await page.getByTitle('IoT Dashboard').click()
    const gauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    await gauge.evaluate(node=>{
        node.setAttribute('cx','44.170')
        node.setAttribute('cy','49.000')

    })
    await gauge.click()
})

test('Drag and Drop',async({page})=>{
    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')
    const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
   const drop = await frame.getByAltText('The chalet at the Green mountain lake').dragTo(frame.locator('#trash'))

//    Other way:
 await frame.locator('li',{hasText:'High Tatras 4'}).hover()
 await page.mouse.down()
 await frame.locator('#trash').hover()
 await page.mouse.up()

 await expect(frame.locator('#trash ul li h5')).toHaveText(["High Tatras 2", "High Tatras 4"])


})

    


