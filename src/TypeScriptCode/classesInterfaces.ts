
//class to class - Extends
//class to interface - Implements
//interface to interface - Extends
//interface follows 100% abstraction
//for Partial abstraction we can use abstract class

class BankPolicy{

    creditpolicy(): void {
        console.log("Bank Credit Policy");
    }
}
interface Worldbank{
    recoverloan(): void;
}

interface Bank{
    loan(): void;
}


class SBI extends BankPolicy implements Bank, Worldbank{
    loan(): void {
        console.log("SBI Loan");

    }  
    recoverloan(): void {  
        console.log("SBI Recover Loan");
    
    }
creditpolicy(): void {
    console.log("SBI Credit Policy");
}
}

let bank:BankPolicy=new SBI();
bank.creditpolicy();