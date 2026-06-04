import{test,expect} from "@playwright/test"
import { NavigationPage } from "../POM/NavigationPage"
import{LayOutPage} from "../POM/LayOutPage"
import { PageManager } from "../POM/PageManager"
// import { faker } from '@faker-js/faker'


test.beforeEach(async({page})=>{
    // await page.goto('http://localhost:4200/')
})

test.only('Test method1',async({page}) =>{
    const pm = new PageManager(page)
    await pm.navigateTo().dataPickerPage()
    await pm.navigateTo().dialogPage()
    // await pm.navigateTo().formsLayouts()
    // await pm.navigateTo().toastrPage()
    // await pm.navigateTo().toopTipPage()

})

test('FormLayoutOperations',async({page})=>{
    // const email_Id=faker.internet.email()
     const pm = new PageManager(page)
    await pm.navigateTo().formsLayouts()
    await pm.onFormlayOutTo().fillDataOnUsingtheGrid('Jegadeesh@gmail.com ','meen98765','Option 2')
    await pm.onFormlayOutTo().fillInLineForm('John smith','q44love@gmail',true)
})
// test('Inline Test',async({page})=>{
//     const pm = new PageManager(page)
//     await pm.navigateTo().dataPickerPage()
//     await pm.datePickerTo().selectCommonDatePickerFromToday(365)

// })
