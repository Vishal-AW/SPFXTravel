import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllExpenceType(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    
        var option = {
            select :"ID,LID,Date,FromCity,ToCity,Visa,Hotel,Advance,Pickup,TravelMode,ArrivalDate,FlightPreference,TrainPreference,DepartureTime/ID,DepartureTime/DepartureTime,ArrivalTime/ID,ArrivalTime/DepartureTime,Author/Id,Author/Title,Remarks",
			filter : filter,
			expand : "DepartureTime,ArrivalTime,Author",
			top: 5000,
			orderby : "SequenceNo"
            }

    return await GetListItem(WebUrl, spHttpClient, "TR_TravelRequestItems", option);
}

export function SaveTravelRquestItems(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_TravelRequestItems", savedata);
}

export function UpdateTravelRquestItems(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_TravelRequestItems", savedata, ID);
}