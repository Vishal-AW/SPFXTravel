import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllExpensesEmployeePayment(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,LID,Amount,VoucherNo,PaymentMode,BankName,ChequeDate,ChequeNo,UTRNo,Remark,ActionType",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_ExpensesEmployeePayment", option);
}

export function SaveExpensesEmployeePayment(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_ExpensesEmployeePayment", savedata);
}

export function UpdateExpensesEmployeePayment(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_ExpensesEmployeePayment", savedata, ID);
}
