import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllExpenseApprover(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,ExpenseName,ExpenseCode,TransactionType,TransactionCopy,Active,Modified,Editor/Title",
        expand: "Editor",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_ExpenseMaster", option);
}

export function SaveExpenseMaster(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_ExpenseMaster", savedata);
}

export function UpdateExpenseMaster(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_ExpenseMaster", savedata, ID);
}
