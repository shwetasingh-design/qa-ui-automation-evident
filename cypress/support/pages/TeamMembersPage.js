class TeamMembersPage {


  columnNames(colName){
    return cy.xpath("//th[normalize-space()='"+colName+"']")
  }
  
  manageAcctsIcon(){
    return cy.xpath("//i[@role='img'][normalize-space()='manage_accounts']")
  }

  EditRoleHeader(){
    return cy.xpath("//div[normalize-space()='Edit Role']")
  }

  allCheckboxes(){
    return cy.xpath("//input[@class='hidden q-checkbox__native absolute q-ma-none q-pa-none']")
  }

  checkBox(levelCount){
    return cy.xpath("//label['"+levelCount+"']//div[@class='q-checkbox cursor-pointer no-outline row inline no-wrap items-center q-checkbox--dense text-main-text text-paragraph']")
  }

  roles(number){
    return cy.xpath("//input[@type='checkbox' and @name='"+number+"']")
  }

  saveButton(){
    return cy.dataCy("login-submit-btn")
  }
  notAuthorizedHeader(){
    return cy.xpath("//div[@class='q-card__section q-card__section--vert q-dialog__title']")
  }

  okButton(){
    return cy.xpath("//span[@class='block']")
  }
  
  assetDescription(){
    return cy.xpath("//textarea[@name='description']")
  }

  saveAssetUpdate(){
    return cy.get('.justify-end > .q-btn > .q-btn__content > .block')
  }
  
  addMember(){
    return cy.xpath("//span[contains(text(),'Add member')]")
  }

  enterEmail(){
    return cy.xpath("//input[@name='email']")
  }

  archive(){
    return cy.xpath("//i[@role='img'][normalize-space()='person_remove']")
  }
  okArchive(){
    return cy.xpath("//span[contains(text(),'OK')]")
  }
  archivedMemberTable(){
    return cy.get('.q-table')
  }
  manageAccounts(){
    return cy.xpath("//button[normalize-space()='manage_accounts']")
  }

}

export default TeamMembersPage