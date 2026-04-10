import { Locator, Page} from "@playwright/test"
import { BaseClass } from "./base_Page"

export class NavigationPage extends BaseClass
{
    // readonly page:Page
    readonly formLayout:Locator// way 2

    constructor(page:Page){
        super(page)
        // this.page=page
        this.formLayout=page.getByTitle('Form Layouts')// way 2
    }

    async formsLayouts()
    {
    await this.selectGrpMenu('Forms')
    await this.formLayout.click()// way 2
    await this.waitForTimeOut(2)
    }

    async dataPickerPage(){
    await this.selectGrpMenu('Forms')
    await this.page.getByTitle('Datepicker').click()//standard way
    await this.waitForTimeOut(2)
    }

    async dialogPage(){
        await this.selectGrpMenu('Modal & Overlays')
        await this.page.getByTitle('Toastr').click()
        await this.waitForTimeOut(2)
    }

    async toastrPage(){
        await this.selectGrpMenu('Modal & Overlays')
        await this.page.getByTitle('Dialog').click()
    }

    async toopTipPage(){
        await this.selectGrpMenu('Modal & Overlays')
        await this.page.getByTitle('Tooltip').click()
    }

    private async selectGrpMenu(gropuItemTitle: string){
        const grpItem=this.page.getByTitle(gropuItemTitle)
        const expandStatus = await grpItem.getAttribute('aria-expanded')
        if(expandStatus=="false")
        {
            await grpItem.click()
        }
    }

}