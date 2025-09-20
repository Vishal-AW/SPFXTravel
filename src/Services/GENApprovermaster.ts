import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllAMData(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}

export function GetModuleData(WebUrl: string, spHttpClient: any, ModuleName: string) {
  return getMethod(WebUrl, spHttpClient, "Module eq '${ModuleName}'");
}



async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,Module,ApproverRoleName,ApproverRoleInternalName",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "GEN_ApproverMaster", option);
}

export function SaveData(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "GEN_ApproverMaster", savedata);
}

export function UpdateData(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "GEN_ApproverMaster", savedata, ID);
}