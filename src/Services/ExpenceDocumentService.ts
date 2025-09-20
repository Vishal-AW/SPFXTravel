import { GetListItem,  UploadFile } from '../DAL/Commonfile';

export function GetAllExpenceDocument(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "*,ID,TravelID,ExpenseID,File,ExpenseType",
        expand: "File",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "TR_ExpenceDocument", option);
}

export function UploadDocument(WebUrl: any, spHttpClient: any, file: any, filename: any, savedata: any) {
 
    UploadFile(WebUrl, spHttpClient, file, filename, "Tran_LifeInsuranceDoc", savedata)
 
}
