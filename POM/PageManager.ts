import{test,expect, Page} from "@playwright/test"
import { NavigationPage } from "./NavigationPage"
import{LayOutPage} from "./LayOutPage"
import { DatePickerPage } from "../POM/datepickerpage"

export class PageManager{
    private readonly page:Page
    private readonly navigationPage: NavigationPage
    private readonly layOutPage: LayOutPage
    private readonly datePickerPage:DatePickerPage

    constructor(page:Page)
    {
        this.page=page
        this.navigationPage=new NavigationPage(this.page)
        this.layOutPage=new LayOutPage(this.page)
        this.datePickerPage=new DatePickerPage(this.page)
    }
     navigateTo(){
        return this.navigationPage
    }

    onFormlayOutTo(){
        return this.layOutPage
    }

     datePickerTo(){
        return this.datePickerPage
    }
}



