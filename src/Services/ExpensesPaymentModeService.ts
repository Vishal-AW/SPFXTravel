import { GetListItem, CreateItem, UpdateItem, DeleteItem } from '../DAL/Commonfile';

export function GetAllExpensesPaymentMode(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,Code,PaymentMode,Active",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_ExpensesPaymentMode", option);
}

export function SaveExpensesPaymentMode(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_ExpensesPaymentMode", savedata);
}

export function UpdateExpensesPaymentMode(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_ExpensesPaymentMode", savedata, ID);
}
export function DeleteExpensesPaymentMode(WebUrl: string, spHttpClient: any, ID: number) {
    return DeleteItem(WebUrl, spHttpClient, "TR_ExpensesPaymentMode", ID);
}