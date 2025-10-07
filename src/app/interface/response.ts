import { IComment } from "./comment";
import { IDevice } from "./device";
import { IFile } from "./file";
import { IMessage } from "./message";
import { ITechSupport } from "./techsupport";
import { ITicket } from "./ticket";
import { IUser } from "./user";

export interface IResponse {
    time: Date | string;
    code: number;
    status: string;
    message: string;
    path: string;
    exception?: string;
    data: { user?: IUser, users?: IUser[], devices: IDevice[], task: any, comment?: IComment, conversation: IMessage[], messages: IMessage[], message: IMessage, ticket: ITicket, tickets: ITicket[], report?: ITicket[], pages?: number, comments?: IComment[], files?: IFile[], tasks?: any[], assignee?: ITechSupport, techSupports?: ITechSupport[] };
}