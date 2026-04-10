import {faker} from "@faker-js/faker"

export class Data_gen{

    userDetails(){
    const userName=faker.person.firstName()
    const eMail=`${userName.replace(" ","")} ${faker.number}@test.com`

}

}

