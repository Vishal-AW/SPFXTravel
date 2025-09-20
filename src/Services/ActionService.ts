import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllAirline(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,AirlineName,Description",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_AirLineMaster", option);
}

export function SaveAirline(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_AirLineMaster", savedata);
}

export function UpdateAirline(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_AirLineMaster", savedata, ID);
}
