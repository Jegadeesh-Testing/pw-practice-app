import { Page } from "@playwright/test";

export class BaseClass{
    readonly page:Page

    constructor(page:Page){
        this.page=page
    }

    async waitForTimeOut(timeInSeconds:number)
    {
        await this.page.waitForTimeout(timeInSeconds*1000)
    }
}