
import{test,expect} from '@playwright/test'
test.beforeEach(async({page}) =>{
    await page.goto('http://uitestingplayground.com/ajax')
    await page.getByRole('button',{ name:'Button Triggering AJAX Request'}).click()
})
test('autowaiting test', async({page}) =>{

    const successButton = page.locator('.bg-success')
    // const text = await page.locator('.bg-success').textContent()

    // await successButton.waitFor({state : 'attached'}) 
    // const text = await successButton.allTextContents()
    
    await expect(successButton).toHaveText('Data loaded with AJAX get request.', {timeout:20000})})

test('alaternative methods for wait @smoke', async ({page}) =>{

    const successButton = page.locator('.bg-success')

    // await page.waitForSelector('.bg-success')
    // await page.waitForResponse('http://uitestingplayground.com/ajaxdata')
        // await page.waitForLoadState('networkidle')
    // await page.waitForTimeout(20000)
    await page.waitForFunction(() => {
        const element = document.querySelector('.bg-success');
        return element && element.textContent.includes('Data loaded with AJAX get request.');
    }
)
    const text = await successButton.allTextContents()
        
    expect(text).toContain('Data loaded with AJAX get request.')
    await successButton.click()

})