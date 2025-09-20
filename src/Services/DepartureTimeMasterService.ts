import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllDepartureTime(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,DepartureTime",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_DepartureTimeMaster", option);
}

export function SaveDepartureTime(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_DepartureTimeMaster", savedata);
}

export function UpdateDepartureTime(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_DepartureTimeMaster", savedata, ID);
}
