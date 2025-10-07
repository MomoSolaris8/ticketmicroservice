import { patchState, signalStore, watchState, withComputed, withHooks, withMethods, withState } from '@ngrx/signals';
import { tapResponse } from '@ngrx/operators';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { initialState, IState } from '../interface/state';
import { computed, inject } from '@angular/core';
import { getMessageCount, updateComments } from '../utils/fileutils';
import { UserService } from '../service/user.service';
import { HotToastService } from '@ngxpert/hot-toast';
import { pipe, switchMap, tap } from 'rxjs';
import { IResponse } from '../interface/response';
import { NotificationService } from '../service/notification.service';
import { TicketService } from '../service/ticket.service';
import { IQuery } from '../interface/query';
import { ITicket } from '../interface/ticket';
import { saveAs } from 'file-saver';
import { IUser } from '../interface/user';
import { UpdatePassword } from '../interface/credentials';

export const AppStore = signalStore(
    { providedIn: 'root' },
    withState<IState>(initialState),
    withComputed((store) => ({
        unreadMessageCount: computed(() => getMessageCount(store.messages()))
    })),
    withMethods((store, userService = inject(UserService), ticketService = inject(TicketService), toastService = inject(HotToastService), notificationService = inject(NotificationService)) => ({
        getProfile: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => userService.profile$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, { profile: response.data.user, devices: response.data.devices, loading: false, error: null });
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        updateUser: rxMethod<IUser>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((user) => userService.update$(user).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ profile: response.data.user, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        updatePassword: rxMethod<UpdatePassword>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((passwordRequest) => userService.updatePassword$(passwordRequest).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        toggleAccountLocked: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => userService.toggleAccountLocked$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ profile: response.data.user, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        toggleAccountExpired: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => userService.toggleAccountExpired$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ profile: response.data.user, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        toggleAccountEnabled: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => userService.toggleAccountEnabled$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ profile: response.data.user, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        enableMfa: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => userService.enableMfa$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ profile: response.data.user, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        disableMfa: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => userService.disableMfa$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ profile: response.data.user, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        updateRole: rxMethod<string>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((role) => userService.updateRole$(role).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ profile: response.data.user, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        getUsers: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => userService.users$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ users: response.data.users, loading: false, error: null }));
                        //toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        getUser: rxMethod<string>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((userUuid) => userService.user$(userUuid).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ user: response.data.user, loading: false, error: null }));
                        //toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        updatePhoto: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => userService.updateImage$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ profile: response.data.user, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        getMessages: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => notificationService.messages$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, { messages: response.data.messages, loading: false, error: null });
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        sendMessage: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => notificationService.sendMessage$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, { messages: response.data.messages, loading: false, error: null });
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        getConversation: rxMethod<string>(pipe(
            tap(() => patchState(store, { loading: true, error: null, conversation: null })),
            switchMap((conversationId) => notificationService.conversation$(conversationId).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, { conversation: response.data.conversation, messages: response.data.messages, loading: false, error: null });
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        replyToMessage: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { error: null })),
            switchMap((form) => notificationService.replyToMessage$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ conversation: [...state.conversation, response.data.message], loading: false, error: null }));
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        getTickets: rxMethod<IQuery>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((query) => ticketService.tickets$(query).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, { tickets: response.data.tickets, pages: response.data.pages, query, loading: false, error: null });
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        getAllTickets: rxMethod<void>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap(() => ticketService.allTickets$().pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, { allTickets: response.data.tickets, loading: false, error: null });
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        getTicket: rxMethod<string>(pipe(
            tap(() => patchState(store, { loading: true, error: null, ticketDetail: null })),
            switchMap((ticketUuid) => ticketService.ticket$(ticketUuid).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ticket: response.data.ticket, comments: response.data.comments, files: response.data.files, tasks: response.data.tasks, assignee: response.data.assignee, techSupports: response.data.techSupports, user: response.data.user } }))
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        saveTicket: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => ticketService.createTicket$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => {
                            let tickets: ITicket[] = null;
                            let allTickets: ITicket[] = null;
                            if (state.tickets?.length > 0) {
                                tickets = [response.data.ticket, ...state.tickets]
                            }
                            if (state.allTickets?.length > 0) {
                                allTickets = [response.data.ticket, ...state.allTickets]
                            }
                            return ({ tickets, allTickets, loading: false, error: null });
                        });
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        updateTicket: rxMethod<ITicket>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((ticket) => ticketService.updateTicket$(ticket).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ...state.ticketDetail, ticket: response.data.ticket }, tickets: response.data.tickets, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        addComment: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((commentForm) => ticketService.addComment$(commentForm).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ...state.ticketDetail, comments: [response.data.comment, ...state.ticketDetail.comments] }, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        updateComment: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => ticketService.updateComment$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ...state.ticketDetail, comments: updateComments(response.data.comment, state.ticketDetail.comments) }, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        uploadFiles: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => ticketService.uploadFiles$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ...state.ticketDetail, files: [...response.data.files, ...state.ticketDetail.files] }, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        downloadFile: rxMethod<string>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((fileUuid) => ticketService.downloadFile$(fileUuid).pipe(
                tapResponse({
                    next: (response) => {
                        saveAs(new File([response.body], response.headers.get('File-Name'), { type: `${response.headers.get('Content-Type')};charset=ut-8` }));
                        patchState(store, (state) => ({ loading: false, error: null }));
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        createTask: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => ticketService.createTask$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ...state.ticketDetail, tasks: [response.data.task, ...state.ticketDetail.tasks] }, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        deleteComment: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => ticketService.deleteComment$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ...state.ticketDetail, comments: state.ticketDetail.comments.filter(comment => comment.commentUuid != form.get('commentUuid')) }, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        updateAssignee: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => ticketService.updateAssignee$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ...state.ticketDetail, assignee: response.data.assignee }, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        deleteFile: rxMethod<FormData>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((form) => ticketService.deleteFile$(form).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ ticketDetail: { ...state.ticketDetail, files: state.ticketDetail.files.filter(file => file.fileUuid != form.get('fileUuid')) }, loading: false, error: null }));
                        toastService.success(response.message);
                    },
                    error: (error: string) => {
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                        patchState(store, { loading: false, error });
                    }
                })
            )))),
        getReport: rxMethod<any>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((request) => ticketService.report$(request).pipe(
                tapResponse({
                    next: (response: IResponse) => {
                        patchState(store, (state) => ({ report: response.data.tickets, loading: false, error: null }));
                        //toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        downloadReport: rxMethod<any>(pipe(
            tap(() => patchState(store, { loading: true, error: null })),
            switchMap((request) => ticketService.downloadReport$(request).pipe(
                tapResponse({
                    next: (response) => {
                        saveAs(new File([response.body], response.headers.get('File-Name'), { type: `${response.headers.get('Content-Type')};charset=ut-8` }));
                        patchState(store, (state) => ({ loading: false, error: null }));
                        //toastService.success(response.message);
                    },
                    error: (error: string) => {
                        patchState(store, { loading: false, error });
                        toastService.error(error ? error : 'An error occurred. Please try again.');
                    }
                })
            )))),
        setReportRequest(reportRequest: {}): void {
            patchState(store, (state) => ({ reportRequest }))
        },
        setCurrentPage(currentPage: number): void {
            patchState(store, (state) => ({ currentPage }))
        }
    })),
    withHooks({
        onInit(store) {
            watchState(store, (state) => {
                console.log('Current state', state);
            });
        }
    })
);