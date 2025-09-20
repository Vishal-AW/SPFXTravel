import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllTravelData(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    var coloumn = "*,ID,RequestID,EmployeeName,EmpolyeeID,Department,Designation,Grade,StartDate,EndDate,TourType,TravelMode,TravelClass,Comment,SendToVendor,FlowType,";
	    coloumn += "TravelAdminallow,TravelAdmin,TravelFinanceallow ,TravelFinance,CurrentApproval,Creator/Id,Creator/Title,Creator/EMail,StatusName/Id,";
	    coloumn += "StatusName/Status,InternalStatus,VendorCode,RequestType,Visa,Advance,AdvanceRemark,Hotel,HotelRemark,Car,CarRemark,MealPreference/ID,MealPreference/MealPreference,SeatPreference/ID,SeatPreference/SeatPreference,TravelType/ID,TravelType/TransportName";
    
        var option = {
				select : coloumn,
				expand : "Creator,StatusName,TravelType,SeatPreference,MealPreference",
				filter : filter,
				top: 5000,
				orderby : "Id desc"
			}

    return await GetListItem(WebUrl, spHttpClient, "TR_TravelRequest", option);
}

export function SaveTravelRquest(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "TR_TravelRequest", savedata);
}

export function UpdateTravelRquest(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "TR_TravelRequest", savedata, ID);
}