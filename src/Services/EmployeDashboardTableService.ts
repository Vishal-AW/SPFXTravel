import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllEmployeDashboardTable(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,InternalName,Status,PublicName,Lookupvalue",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_EmployeDashboardTable", option);
}

export function SaveEmployeDashboardTable(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_EmployeDashboardTable", savedata);
}

export function UpdateEmployeDashboardTable(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_EmployeDashboardTable", savedata, ID);
}
