import{test,expect} from '@playwright/test'
import { Popup, popup } from 'leaflet'

test.only('Window handling test', async ({ page }) =>{

    await page.goto('https://the-internet.herokuapp.com/windows')
    const [newpage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.click('a[href="/windows/new"]')
    ])
    await newpage.waitForLoadState()

    expect(newpage.getByRole('heading',{name:'New Window'})).toHaveText('New Window')
    page.bringToFront()
    // expect(newpage.locator('div h3')).toHaveText('Opening a new window')

})
// test('String program', async ({ page }) =>{

// let input='MAKER IN PROGRESS'

//  let textSplit=input.split(' ').

// let output=''

// for(let i=0;i<input.length;i++)
// {

//     textSplit
// }


// })