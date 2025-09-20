import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllExpenseApprover(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "*,ApproverID/ID,ApproverID/OfficeEmail,ApproverID/FirstName,SequenceNo,ApproverCode,Role",
        expand: "ApproverID",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_ExpenseApprover", option);
}

export function SaveExpenseApprover(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_ExpenseApprover", savedata);
}

export function UpdateExpenseApprover(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_ExpenseApprover", savedata, ID);
}
