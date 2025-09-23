import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllCommonConfiguration(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}

export function getCommonConfigurationFlow(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "(Title eq 'Travel Admin Flow' and Allow eq 1) or (Title eq 'Travel Advance Flow' and Allow eq 1) or (Title eq 'Travel Policy Allow' and Allow eq 1)");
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
