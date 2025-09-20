import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllCity(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,CityName,CityGrade",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_CityMaster", option);
}

export function SaveCity(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_CityMaster", savedata);
}

export function UpdateCity(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_CityMaster", savedata, ID);
}
