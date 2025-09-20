import { GetListItem, CreateItem, UpdateItem, DeleteItem } from '../DAL/Commonfile';

export function GetAllCurrencyType(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,CurrencyType,Active",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_CurrencyType", option);
}

export function SaveCurrencyType(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_CurrencyType", savedata);
}

export function UpdateCurrencyType(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_CurrencyType", savedata, ID);
}
export function DeleteCurrencyType(WebUrl: string, spHttpClient: any, ID: number) {
    return DeleteItem(WebUrl, spHttpClient, "TR_CurrencyType", ID);
}