import{ Page,expect} from "@playwright/test"
import { BaseClass } from "./base_Page"

export class DatePickerPage extends BaseClass{

    // private readonly page:Page

    constructor(page:Page){
       super(page)
    }

    async selectCommonDatePickerFromToday(dateInput:number){
        await this.page.locator('nb-card').getByRole('textbox',{name:'Form Picker'}).click()
            // await page.locator('nb-card').getByRole('textbox',{name:'Form Picker'}).fill("Apr 15,2028")
        
            let date = new Date()
            date.setDate(date.getDate()+dateInput)
        
            let expectedDate= date.getDate().toString()
            let expectedYear = date.getFullYear()
            let expectedMonthShort = date.toLocaleString('en-us',{month:'short'})
            let expectedMonthLong = date.toLocaleString('en-us',{month:'long'})
        
            let inputDate= `${expectedMonthShort} ${expectedDate} ${expectedYear}`    
            console.log(inputDate)
            let verifyDate = ` ${expectedMonthLong} ${expectedYear} `  
        
            let actualDate= await this.page.locator('nb-calendar-view-mode').getByRole('button').textContent()
            await this.page.locator('nb-card').getByRole('textbox',{name:'Form Picker'}).fill(inputDate)
        
            while(!actualDate.includes(verifyDate))
            {
                await this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click()
                    actualDate= await this.page.locator('nb-calendar-view-mode').textContent()
            }
            await this.page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate,{exact:true}).click()
            expect(actualDate).toContain(verifyDate)
    }


}