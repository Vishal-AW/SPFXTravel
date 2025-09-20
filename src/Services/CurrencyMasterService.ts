import { GetListItem, CreateItem, UpdateItem, DeleteItem } from '../DAL/Commonfile';

export function GetAllCurrency(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        //select: "ID,CurrnecyName,Description,BascCurrency,Active,Modified,Editor/Title",
        select: "ID,CurrnecyName,Description,BascCurrency,Active",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_CurrencyMaster", option);
}

export function SaveCurrency(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_CurrencyMaster", savedata);
}

export function UpdateCurrency(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_CurrencyMaster", savedata, ID);
}

export function DeleteCurrency(WebUrl: string, spHttpClient: any, ID: number) {
    return DeleteItem(WebUrl, spHttpClient, "TR_CurrencyMaster", ID);
}