
abstract class BankPolicy{
   fee:number=1000;
    abstract creditpolicy(): void;

    creditscore():void{
        console.log("Bank Credit Score");
    }
}

class SBI extends BankPolicy{
    creditpolicy(): void {
        console.log("SBI Credit Policy");
    }
    creditscore(): void {
        console.log("SBI Credit Score");
    }   }


  let  sbi:SBI=new SBI();
    sbi.creditpolicy();
    sbi.creditscore();