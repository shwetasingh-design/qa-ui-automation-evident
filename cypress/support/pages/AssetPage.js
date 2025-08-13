class AssetPage {

    assetName(){
      return cy.dataCy("asset-details-name")    
    }

    investNow(){
        // return cy.xpath("//span[@class='block' and contains(.,'Invest now')]")
        return cy.dataCy("invest-now-btn")  
        // return cy.get(':nth-child(2) > .q-btn > .q-btn__content > .q-icon')
    }

    placeYourOrder(){
        return cy.dataCy("place-new-order-btn")
    }

    buyTab(){
        return cy.xpath("//div[@class='q-tab__label' and contains(.,'Buy')]")
    }

    sellTab(){
        return cy.xpath("//div[@class='q-tab__label' and contains(.,'Sell')]")
    }

    placeYourOfferTitle(){
        // return cy.xpath("//div[@class='text-dark text-h2 text-uppercase' and contains(.,'Place your offer')]")
        return cy.dataCy("dialog-place-order-btn")
    }

    buyingText(){
        // return cy.xpath("//span[@class='text-body1 text-weight-bold text-positive' and contains(.,'Buying ')]")
        return cy.get('.q-my-md > .text-positive')
    }

    sellingText(){
        // return cy.get('.q-my-md > .text-body1')
        return cy.get('.q-my-md > .text-negative')
        // return cy.get("//span[@class='text-negative' and contains(.,'Selling ')]")

    }

    pricePerUnit(){
        return cy.xpath('//input[@name="price"]')
    }


    units(){
        return cy.xpath('//input[@name="units"]')
    }

    offerValues(){
        return cy.get('span.text-paragraph-data.text-dark')
    }

    tradeValue(){
        // return cy.get('body > div:nth-child(9) > div > div.q-dialog__inner.flex.no-pointer-events.q-dialog__inner--minimized.q-dialog__inner--standard.fixed-full.flex-center > div > form > div.order-form-dialog__section > div:nth-child(4) > div:nth-child(2) > span.text-body1.text-weight-bold')
           return cy.get('.order-form-dialog__section > :nth-child(4) > :nth-child(2)')
        //    return cy.get(':nth-child(4) > :nth-child(2) > .text-paragraph-data')
    }

    fees(){
        // return cy.get('body > div:nth-child(9) > div > div.q-dialog__inner.flex.no-pointer-events.q-dialog__inner--minimized.q-dialog__inner--standard.fixed-full.flex-center > div > form > div.order-form-dialog__section > div:nth-child(5) > div:nth-child(2) > span.text-body1.text-weight-bold')
        return cy.get(':nth-child(5) > :nth-child(2) > .text-paragraph-data')
    }

    totalAmount(){
        // return cy.get('body > div:nth-child(9) > div > div.q-dialog__inner.flex.no-pointer-events.q-dialog__inner--minimized.q-dialog__inner--standard.fixed-full.flex-center > div > form > div.order-form-dialog__section > div:nth-child(6) > div:nth-child(2) > span.text-body1.text-weight-bold')
       return cy.get(':nth-child(6) > :nth-child(2) > .text-paragraph-data')
    //    return cy.get('.order-form-dialog__section > .q-mb-md > :nth-child(2)')
    //    return cy.get(':nth-child(6) > :nth-child(2) > .text-paragraph-data')
    }

    balance(){
    
        return  cy.get(':nth-child(7) > :nth-child(2) > .text-paragraph-data')
        // return cy.get('span.text-paragraph-data.text-positive')

    }

    expiry(){

        return cy.get('body > div:nth-child(9) > div > div.q-dialog__inner.flex.no-pointer-events.q-dialog__inner--minimized.q-dialog__inner--standard.fixed-full.flex-center > div > form > div.order-form-dialog__section > div.row.justify-center > div > div')
    }

    expiryDate(){
        return cy.get('input[name=expiry]')
    }

    placeOffer(){
       return cy.get('body > div:nth-child(9) > div > div.q-dialog__inner.flex.no-pointer-events.q-dialog__inner--minimized.q-dialog__inner--standard.fixed-full.flex-center > div > form > div.flex.items-center.justify-between.q-mt-md.q-mb-sm.q-px-md > button.q-btn.q-btn-item.non-selectable.no-outline.q-btn--outline.q-btn--rectangle.text-positive.q-btn--actionable.q-focusable.q-hoverable.q-btn--active')
    }
    placeBuyOffer(){
        // return cy.xpath("//span[@class='block' and contains(.,'Place Buy Offer')]")
        return cy.get('[data-cy="dialog-place-order-btn"] > .q-btn__content > .block')
    }
   
    placeSellOffer(){
        return cy.xpath("//span[@class='block' and contains(.,'Place Sell Offer')]")
    }


    confirmBuy(){
        // return cy.xpath("//div[@class='text-dark text-h2 text-uppercase' and contains(.,' Confirm Buy')]")
        return cy.get('.q-card > :nth-child(1) > .text-body-title')
    }

    confirmSell(){
        return cy.xpath("//div[@class='text-dark text-h2 text-uppercase' and contains(.,' Confirm Sell')]")
    }

    makeOffer(){
        return cy.dataCy('confirm-order-btn')
    }

    sellOffer(){
        return cy.xpath("//table/tbody/tr[1]/td[4]//div[@class='q-radio cursor-pointer no-outline row inline no-wrap items-center' and @data-cy='set-active-order']")
    }

    col(index) {
        return cy.get(`tr td:nth-child(${index})`)
    }

    cancelOfferButton(){
        return cy.xpath("//i[@class='q-icon notranslate material-icons' and contains(.,'cancel')]")
    }

    cancelButton(){
        return cy.xpath("//span[@class='block' and contains(.,'Cancel offer')]")
    }

    selectOffer(){
    return cy.get(':nth-child(2) > .orders-table > .q-table__container > .q-table__middle > .q-table > tbody > :nth-child(1) > .text-center > [data-cy="set-active-order"] > .q-radio__inner')
    }

    selectOfferUnderBuy(){
        return cy.xpath("//table/tbody/tr[1]/td[4]//div[@class='q-radio cursor-pointer no-outline row inline no-wrap items-center' and @data-cy='set-active-order']")
    }


    placeSellOrder(){
        return cy.get('[data-cy="form-place-order-btn"] > .q-btn__content > .block')
    }

    units(){
        return cy.xpath("//input[@name='units']")
    }

    placeBuyOrder(){
        return cy.get('[data-cy="form-place-order-btn"] > .q-btn__content > .block')
    }


    sellNow(){
        return cy.xpath("//span[@class='block' and contains(.,' Sell Now ')]")
    }

    buyNow(){
        return cy.xpath("//span[@class='block' and contains(.,' Buy Now ')]")
    }
}
 export default AssetPage