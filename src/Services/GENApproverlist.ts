import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllALData(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,ApproverRoleName,ApproverRoleInternalName,SystemDefined,EMP_Code",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "GEN_ApproverRoleList", option);
}

export function SaveData(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "GEN_ApproverRoleList", savedata);
}

export function UpdateData(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "GEN_ApproverRoleList", savedata, ID);
}