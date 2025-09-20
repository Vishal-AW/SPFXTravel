import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllEmployeeInfoShow(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ColumnName,ColumInternalname,InternalPage,VendorPage,ID",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_EmployeeInfoShow", option);
}

export function SaveEmployeeInfoShow(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_EmployeeInfoShow", savedata);
}

export function UpdateEmployeeInfoShow(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_EmployeeInfoShow", savedata, ID);
}
