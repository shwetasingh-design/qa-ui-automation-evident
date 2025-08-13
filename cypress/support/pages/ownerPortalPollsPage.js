class OwnerPortalPollsPage{

    pollsTab(){
        return cy.xpath("//div[@class='q-tab__label' and contains(.,'Polls')]")
    }
    addPollButton(){
        return cy.xpath("//span[@class='block' and contains(.,'Add ')]")
    }

    pollTitle(){
        return cy.xpath("//input[@name='poll-title']")
    }
    
    pollShortDescription(){
        return cy.xpath("//textarea[@name='short-description']")
    }

    pollLongDescription(){
        return cy.xpath("//textarea[@name='long-description']")
    }

    startDate(){
        return cy.xpath("//input[@name='start-date']")
    }

    endDate(){
        return cy.xpath("//input[@name='end-date']")
    }

    continueButton(){
        return cy.get('.bg-primary > .q-btn__content > .block')
    }

    publishButton(){
        return cy.get('.bg-positive > .q-btn__content > .block')
    }
   
    saveAsDraft(){
        return cy.xpath("//span[contains(.,'Save as draft')]/span")
    }

    question1Title(){
        return cy.xpath("//div[@class='q-stepper__step-inner']//div//div//div[contains(.,'Question 1')]")
    }

    question1(){
        return cy.xpath("//input[@name='question-1']")
    }

    question2(){
        return cy.xpath("//input[@name='question-2']")
    }

    question1Description(){
        return cy.xpath("//textarea[@name='question-1-description']")
    }

    question2Description(){
        return cy.xpath("//textarea[@name='question-2-description']")
    }


    option1(){
        return cy.xpath("//input[@name='option-0-1']")
    }
    option2(){
        return cy.xpath("//input[@name='option-0-2']")
    }

    option3(){
        return cy.xpath("//input[@name='option-0-3']")
    }

    option11(){
        return cy.xpath("//input[@name='option-1-1']")
    }
    option12(){
        return cy.xpath("//input[@name='option-1-2']")
    }

    option13(){
        return cy.xpath("//input[@name='option-1-3']")
    }
    
    addOptionButton(){
        return cy.xpath("//span[contains(.,'Add option')]//span")
    }

    savePoll(){
        return cy.xpath("//span[@class='block' and contains(.,'Save')]")
    }

    addQuestion(){
        return cy.xpath("//span[@class='block' and contains(.,'Add question')]")
    }
    
    publish(){
        return cy.xpath("//span[@class='block' and contains(.,'Publish')]")
    }

    okButtonToPublish(){
        return cy.xpath("//span[@class='block' and contains(.,'OK')]")
    }

    notificationMessage(){
        return cy.xpath("//div[@class='q-notification__message col' and contains(.,'A poll is already active on given date/time')]")
    }

    view(){
        
        return cy.xpath(("//span[@class='block' and contains(.,'View')]"))
    }

    publishedPoll(){
        return cy.xpath("//div[normalize-space()='Published']")
    }

    pollsKnowMore(){
        return cy.xpath("//div[@class='text-body-title text-light-text' and contains(.,'Polls')]")
    }

    pollText(titleText){
        return cy.xpath("//div[normalize-space()='"+titleText+"']")
    }

    viewPollInvestor(){
        return cy.xpath("//span[@class='block' and normalize-space()='View']")
    }

    viewPollDetails(){
        return cy.xpath("//div[@class='text-body-title' and normalize-space()='Poll Details']")
    }

    publishedDetails(){
        return cy.xpath("//div[@class='ellipsis' and normalize-space()='Published']")
    }

    closePollDetails(){
        return cy.xpath("//i[normalize-space()='close']")
    }



}

export default OwnerPortalPollsPage