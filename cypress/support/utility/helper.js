import AssetPage from "../pages/AssetPage";
import moment from 'moment';
moment().format();
const assetPage = new AssetPage();
class helper {

  generateRandomWord(arr, length) {
    return Array
            .from({ length },() => arr[Math.floor(Math.random() * arr.length)])
            .join("");
  }

  stringGen(len, num) {
    var text = "";
    var alpha = "abcdefghijklmnopqrstuvwxyz";
    var alnum = "abcdefghijklmnopqrstuvwxyz0123456789";

    for (var i = 0; i < len; i++) {
      if (!num) text += alnum.charAt(Math.floor(Math.random() * alnum.length));
      else text += alpha.charAt(Math.floor(Math.random() * alpha.length));
    }
    return text;
  }

  formatThedate() {
    const today = new Date();
    const yy = today.getFullYear().toString().substr(-2);
    let mm = today.getMonth() + 2; // Months start at 0!
    let dd = today.getDate();

    if (dd < 10) dd = "0" + dd;
    if (mm < 10) mm = "0" + mm;

    const formattedToday = dd + "/" + mm + "/" + yy;
    return formattedToday;
  }

  buyOfferShownUnderSell(price, units, expiry) {
    cy.wait(10000);
    cy.get("tr td:nth-child(1)").each(($e1, index, $list) => {
      //iterating through array of elements
      const t = $e1.text(); //storing iterated element in text
      if (t.includes(price)) {
        //If text found, iteration stops
        cy.get("tr td:nth-child(1)")
          .eq(index)
          .next()
          .then((Units) => {
            const unitsText = Units.text().trim();
            expect(unitsText).to.contains(units);
          });
        // cy.get('tr td:nth-child(1)')
        //     .eq(index).next().next()
        //     .then(expiryCol => {
        //         const expiryText = expiryCol.text().trim();
        //         expect(expiryText).to.contains(expiry);
        //     })
      }
    });
  }

  // sellOfferShownUnderBuy(price, units, expiry) {
  //   cy.wait(10000);
  //   cy.get("tr td:nth-child(1)").each(($e1, index, $list) => {
  //     //iterating through array of elements
  //     const t = $e1.text(); //storing iterated element in text
  //     if (t.includes(price)) {
  //       //If text found, iteration stops
  //       cy.get("tr td:nth-child(1)")
  //         .eq(index)
  //         .next()
  //         .then((Units) => {
  //           const unitsText = Units.text().trim();
  //           expect(unitsText).to.contains(units);
  //         });
  //       // cy.get('tr td:nth-child(1)')
  //       //     .eq(index).next().next()
  //       //     .then(expiryCol => {
  //       //         const expiryText = expiryCol.text().trim();
  //       //         expect(expiryText).to.contains(expiry);
  //       //     })
  //     }
  //   });
  // }

  sellOfferShownUnderBuy(price, units, expiry) {

    cy.wait(10000)
    assetPage.sellOffer().first().should('be.visible')
    // cy.get("tr td:nth-child(1)").each(($e1, index, $list) => {
    //   //iterating through array of elements
    //   const t = $e1.text(); //storing iterated element in text
    //   if (t.includes(price)) {
    //     //If text found, iteration stops
    //     cy.get("tr td:nth-child(1)")
    //       .eq(index)
    //       .next()
    //       .then((Units) => {
    //         const unitsText = Units.text().trim();
    //         expect(unitsText).to.contains(units);
    //       });
        // cy.get('tr td:nth-child(1)')
        //     .eq(index).next().next()
        //     .then(expiryCol => {
        //         const expiryText = expiryCol.text().trim();
        //         expect(expiryText).to.contains(expiry);
        //     })
      // }
    // });
  }


  cancelBuyOffer(price, units) {
    cy.get("tr td:nth-child(1)").each(($e1, index, $list) => {
      //iterating through array of elements
      const t = $e1.text(); //storing iterated element in text
      if (t.includes(price)) {
        //If text found, iteration stops
        // cy.get('tr td:nth-child(1)')
        //     .eq(index).next()
        //     .then(Units => {
        //         const unitsText = Units.text().trim();
        //         expect(unitsText).to.contains(units);
        //     })
        cy.get("tr td:nth-child(1)")
          .eq(index)
          .next()
          .next()
          .next()
          .then((selectCancel) => {
            // expect(selectCancel).exist()
            assetPage.cancelOfferButton().first().click({ force: true });
            assetPage.cancelButton().click({ force: true });
          });
      }
    });
  }

  sellUnits(price, units) {
    assetPage.selectOffer().click({ force: true });
    cy.wait(3000);
    assetPage.units().type(1)
    assetPage.placeSellOrder().click({ force: true });
    cy.wait(3000);

    assetPage.sellNow().click({ force: true });
  }

  buyUnits(price, units) {
    assetPage.selectOfferUnderBuy().first().click({ force: true });
    cy.wait(3000);
    assetPage.units().type(1)
    assetPage.placeBuyOrder().click({ force: true });
    cy.wait(3000);
    assetPage.buyNow().click({ force: true });
  }



    name() {
       return (new Date%9e6).toString(36)
    }


    patientLastName() {
        return (new Date%9e6).toString(36)
     }

     orgName() {
      return (new Date%9e6).toString(36)
   }
   

    dateFunction(){
        var date = new Date();
        var d = new Date(date);
            date = [
                d.getFullYear(),
                ('0' + (d.getMonth() + 1)).slice(-2),
                ('0' + d.getDate()).slice(-2)
            ].join('-');
    
         return date 
    }

    futureDateFunction(){
        var date = new Date();
        var d = new Date(date);
            date = [
                d.getFullYear(),
                ('0' + (d.getMonth() + 2)).slice(-2),
                ('0' + d.getDate()).slice(-2)
            ].join('-');
    
         return date 
    }

    convert(input) {
        var parts = input.split(':'),
            minutes = +parts[0],
            seconds = +parts[1];

        return ((minutes * 60 + seconds).toFixed(2)).toString();
    }

    getDateISO(){
        let d = new Date();
        const currentHour = d.getHours();
        const currentMinutre = d.getMinutes()
        const offset = d.getTimezoneOffset();
        d = new Date(d.getTime() - (offset * 60 * 1000));
        let myDate = d.toISOString().split('T')[0];
        return myDate;
    }

     deleteDownloadsFolder() {
        const downloadsFolder = Cypress.config('downloadsFolder')
        cy.task('deleteFolder', downloadsFolder)
      }

    //    getDateTime() {
    //     var original = new Date();
    //     var subtract20min = new Date();
    //     // cy.log("before : " + original);
    //     // var subtractedMinutes=subtract20min.setTime(original.getTime() - 20*60);
    //     // cy.log("after : " + subtractedMinutes);
    //     // var twentyMinuteAgo = new Date( Date.now() - 1000 * (60 * 20) )
    //     var fivehrsAgo=moment().subtract(5, 'h').format();
    //     // subtract '30' minutes from the current datetime 
    //     console.log(moment().subtract(30, 'm').format());
    //     var twentyMinuteAgo=moment().subtract(20, 'm').format()

    //     var now     = new Date(); 
    //     var year    = now.getFullYear();
    //     var month   = now.getMonth()+1; 
    //     var day     = now.getDate();
    //     // var hour    = now.getHours()-5;        
    //     // var minute  = now.getMinutes()-twentyMinuteAgo;
    //     // var minute=subtractedMinutes;
    //     var minute=twentyMinuteAgo;
    //     var second  = now.getSeconds(); 
    //     if(month.toString().length == 1) {
    //          month = '0'+month;
    //     }
    //     if(day.toString().length == 1) {
    //          day = '0'+day;
    //     }   
    //     if(hour.toString().length == 1) {
    //          hour = '0'+hour;
    //     }
    //     if(minute.toString().length == 1) {
    //          minute = '0'+minute;
    //     }
    //     if(second.toString().length == 1) {
    //          second = '0'+second;
    //     }   
    //     var dateTime = year+'-'+month+'-'+day+' '+hour+':'+minute+':'+second;   
    //      return dateTime;
    // }

getDateTime(){

let now = moment();

let year = now.get('year');
let month = now.get('month');  // 0 to 11
let date = now.get('date');
let hour = now.subtract(5, 'h')
let minute = now.subtract(29, 'm')
let second = now.get('second');
var dateTime = now.format("YYYY-MM-DD HH:mm:ss")
return dateTime;




    }


futureDateAndTime(){

       var now     = new Date(); 
        var year    = now.getFullYear();
        var month   = now.getMonth()+1; 
        var day     = now.getDate()+1;
        var hour    = now.getHours();
        var minute  = now.getMinutes();
        var second  = now.getSeconds();
 

      if(month.toString().length == 1) {
        month = '0'+month;
      }
      if(day.toString().length == 1) {
           day = '0'+day;
      }   
      if(hour.toString().length == 1) {
           hour = '0'+hour;
      }
      if(minute.toString().length == 1) {
           minute = '0'+minute;
      }
      if(second.toString().length == 1) {
           second = '0'+second;
      }
      var dateTime = year+'-'+month+'-'+day+' '+hour+':'+minute+':'+second;
        return dateTime;

}
}
export default helper
