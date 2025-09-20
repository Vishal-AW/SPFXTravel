import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllExpenseNotificationSetting(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,NotificationName,InternalName,ToUser,CCUser,DefaultUser/ID,DefaultUser/Title,DefaultUser/EMail,Description,NotificationAllow",
        expand: "DefaultUser",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_ExpenseNotificationSetting", option);
}

export function SaveExpenseNotificationSetting(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_ExpenseNotificationSetting", savedata);
}

export function UpdateExpenseNotificationSetting(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_ExpenseNotificationSetting", savedata, ID);
}
