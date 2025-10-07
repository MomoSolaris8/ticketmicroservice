import { IComment } from "./comment";
import { IFile } from "./file";
import { ITechSupport } from "./techsupport";
import { ITicket } from "./ticket";
import { IUser } from "./user";

export interface ITicketDetail {
    ticket: ITicket;
    comments?: IComment[];
    files?: IFile[];
    tasks?: any[];
    assignee?: ITechSupport;
    techSupports?: ITechSupport[];
    user?: IUser;
}