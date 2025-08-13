class TestingTheWaterPage{

    createAsset(){
      return cy.xpath("//span[@class='block' and contains(.,'Create New Asset')]")    
    }

    commitmentRadioButton(){
        // return cy.xpath("//input[@class='hidden q-radio__native q-ma-none q-pa-none' and @type='radio']")
        return cy.get('[aria-label="Commitment"] > .q-radio__label')
    }

    assetNameTextField(){
        return cy.dataCy('name-asset_basics_create')
        
    }

    descriptionTextField(){
        return cy.dataCy('description-asset_basics_create')
        // cy.get('[data-v-62ce337b=""][data-cy="asset-location"] > .q-field > .q-field__inner > .q-field__control > .q-field__append > .q-icon')
    }

    assetLocation(){
        // return cy.dataCy('asset-location')
        return cy.get('.q-field__control-container > [data-cy="asset-location"]')
    }

    assetCategory(){

        // return cy.dataCy("asset-category")
        return cy.get('.q-field__control-container > [data-cy="asset-category"]')
    }

    listBox(){
        return cy.xpath("//div[@class='q-menu q-position-engine scroll']")
    }

    assetImpact(){
    
        // return cy.dataCy('asset-impact')
        return cy.get('.q-field__control-container > [data-cy="asset-impact"]')
    }

    saveButton(){

        return cy.xpath("//span[@class='block' and contains(.,'Save')]")

    }

    dashboardText(){
        return cy.xpath("//div[@class='text-body-title' and contains(.,'Dashboard')]")
    }

    launchCampaign(){
        return cy.xpath("//div[@class='text-caption text-uppercase' and contains(.,'Launch campaign')]")
    }

    companyTitle(){
        return cy.dataCy('funding-round-create_commitment')
    }

    targetAmount(){
        return cy.dataCy('target-amount-create_commitment')
    }

    maxCommitmentAmt(){
        return cy.dataCy('max-commitment-create_commitment')
    }

    minTarget(){
        return cy.dataCy('minimum-target-create_commitment')
    }

    commitmentStartDate(){
        return cy.dataCy('start-date-create_commitment')
    }

    proceeds(){
        return cy.dataCy('use-of-proceeds-create_commitment')
    }

    attempt(){
        return cy.dataCy('funding-attempt-create_commitment')
    }

    minCommitmentAmt(){
        return cy.dataCy('minimum-amount-create_commitment')
    }

    commitmentEndDate(){
        return cy.dataCy('end-date-create_commitment')
    }
}
 export default TestingTheWaterPage