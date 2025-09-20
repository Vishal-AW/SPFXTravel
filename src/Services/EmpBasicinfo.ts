import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllEmp(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}

export function GetEmpID(WebUrl: string, spHttpClient: any , UserId: number) {
    return getMethod(WebUrl, spHttpClient, "User_Name/Id eq " + UserId);
}


async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    var selectOption = "ID,FirstName,MiddleName,LastName,Designation/Designation,DesignationId,EmpStatus,User_Name/EMail,User_Name/Title,User_Name/Id,DOB,JoiningDate,EmpCode,Profile_Pic_Url,"
		    selectOption += "DOB_Months,Facebook,Google,LinkedIn,Twitter,Department/DepartmentName,Division/Division,Region/Region,Branch/Branch,OfficeEmail,MobileNo,";
		    selectOption += "DesignationId,DepartmentId,DivisionId,RegionId,BranchId,ContactNumber,Manager/Id,Manager/FullName,Company/CompanyName,Gender,";
			selectOption += "MaritalStatus,Profile_Pic_Url,FullName,Grade/Grade,Role/Id,Role/Role,Manager/EmpCode,ProbationStatus,Company/Id,Designation/Id,Grade/Id,OnProbationTill";
		
		let option = {
			select : selectOption,
			filter : filter,
			expand : "User_Name,Designation,Department,Division,Region,Branch,Manager,Company,Grade,Role",
			top : 5000,
			orderby : "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "Emp_BasicInfo", option);
}

export function SaveCity(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "Emp_BasicInfo", savedata);
}

export function UpdateCity(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "Emp_BasicInfo", savedata, ID);
}