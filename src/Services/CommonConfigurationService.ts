import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllCommonConfiguration(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,Title,SettlementAmount,SettlementPolicy,Allow,Flow,FlowStart",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_CommonConfiguration", option);
}

export function SaveCommonConfiguration(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_CommonConfiguration", savedata);
}

export function UpdateCommonConfiguration(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_CommonConfiguration", savedata, ID);
}
