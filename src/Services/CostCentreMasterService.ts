import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllCostCentreMaster(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,CostCentreName,Description,status",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_CostCentreMaster", option);
}

export function SaveCostCentreMaster(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_CostCentreMaster", savedata);
}

export function UpdateCostCentreMaster(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_CostCentreMaster", savedata, ID);
}
