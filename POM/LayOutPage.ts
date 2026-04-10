import{test,Page} from "@playwright/test"

export class LayOutPage{

    readonly page: Page

    constructor(page:Page)
    {
        this.page=page
    }
    

    async fillDataOnUsingtheGrid(eMail:string,password:string,optionButton:string){
    
        const Grid = this.page.locator('nb-card',{hasText:'Using the Grid'})
        await Grid.getByRole('textbox',{name:'Email'}).fill(eMail)
        await Grid.getByRole('textbox',{name:'Password'}).fill(password)
        await Grid.getByRole('radio',{name:optionButton}).check({force:true})
        await Grid.getByRole('button',{name:'SIGN IN'}).click()
    }
    /**
     * 
     * @param name : valid user name
     * @param eMail :valid email
     * @param rememberMe : remember checkbox
     */

    async fillInLineForm(name:string,eMail:string,rememberMe:boolean)
    {
        const Grid = this.page.locator('nb-card',{hasText:'Inline form'})
        await Grid.getByPlaceholder(name)
        await Grid.getByRole('textbox',{name:'Email'}).fill(eMail)
        if(rememberMe)
        await Grid.getByRole('checkbox').check({force:true})
        await Grid.getByRole('button',{name:'SUBMIT'}).click()
    }



}