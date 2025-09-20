import { GetListItem, CreateItem, UpdateItem, DeleteItem } from '../DAL/Commonfile';

export function GetAllTravelPolicy(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,City,EmployeeName,EmployeeCode,Grade,TransportMode,TravelSubType,PolicyType,Active",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_TravelPolicyMaster", option);
}

export function SaveTravelPolicy(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_TravelPolicyMaster", savedata);
}

export function UpdateTravelPolicy(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_TravelPolicyMaster", savedata, ID);
}
export function DeleteTravelPolicy(WebUrl: string, spHttpClient: any, ID: number) {
    return DeleteItem(WebUrl, spHttpClient, "TR_TravelPolicyMaster", ID);
}