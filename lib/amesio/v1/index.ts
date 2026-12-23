/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Registers every v1 command for the `amesio` executable,
 * grouped by resource, onto a commander program.
 */

/*
 * Module dependencies
 */

import { type Command } from 'commander';

import * as ClientV1AppsCancelAddedEvent from './commands/client-v1-apps-cancel-added-event';
import * as ClientV1AppsUpdateAddedEvent from './commands/client-v1-apps-update-added-event';
import * as ClientV1EventsCreateEvent from './commands/client-v1-events-create-event';
import * as ClientV1EventsCreateEventInvite from './commands/client-v1-events-create-event-invite';
import * as ClientV1FinanceReadInvoiceSummary from './commands/client-v1-finance-read-invoice-summary';
import * as ClientV1FinanceReadInvoiceSummaries from './commands/client-v1-finance-read-invoice-summaries';
import * as ClientV1FinanceReadWorkspacePayments from './commands/client-v1-finance-read-workspace-payments';
import * as ClientV1StaffReadTimeOff from './commands/client-v1-staff-read-time-off';
import * as ClientV1StaffRemoveTimeOff from './commands/client-v1-staff-remove-time-off';
import * as ClientV1StaffUpsertTimeOff from './commands/client-v1-staff-upsert-time-off';
import * as ClientV1UsersWhoami from './commands/client-v1-users-whoami';
import * as ClientV1WebhooksCreateOne from './commands/client-v1-webhooks-create-one';
import * as ClientV1WebhooksDeleteOne from './commands/client-v1-webhooks-delete-one';
import * as ClientV1WebhooksReadOne from './commands/client-v1-webhooks-read-one';
import * as ClientV1WebhooksReadDeliveries from './commands/client-v1-webhooks-read-deliveries';
import * as ClientV1WebhooksReadMany from './commands/client-v1-webhooks-read-many';
import * as ClientV1WebhooksReplayDelivery from './commands/client-v1-webhooks-replay-delivery';
import * as ClientV1WebhooksRotateSecret from './commands/client-v1-webhooks-rotate-secret';
import * as ClientV1WebhooksTestOne from './commands/client-v1-webhooks-test-one';
import * as ClientV1WebhooksUpdateOne from './commands/client-v1-webhooks-update-one';
import * as ClientV1WorkspacesApproveBooking from './commands/client-v1-workspaces-approve-booking';
import * as ClientV1WorkspacesArchiveClient from './commands/client-v1-workspaces-archive-client';
import * as ClientV1WorkspacesCancelBooking from './commands/client-v1-workspaces-cancel-booking';
import * as ClientV1WorkspacesCheckInBooking from './commands/client-v1-workspaces-check-in-booking';
import * as ClientV1WorkspacesCreateBooking from './commands/client-v1-workspaces-create-booking';
import * as ClientV1WorkspacesCreateClient from './commands/client-v1-workspaces-create-client';
import * as ClientV1WorkspacesReadOne from './commands/client-v1-workspaces-read-one';
import * as ClientV1WorkspacesListServiceTypes from './commands/client-v1-workspaces-list-service-types';
import * as ClientV1WorkspacesReadWorkspaceBookings from './commands/client-v1-workspaces-read-workspace-bookings';
import * as ClientV1WorkspacesReadClientBookings from './commands/client-v1-workspaces-read-client-bookings';
import * as ClientV1WorkspacesListClients from './commands/client-v1-workspaces-list-clients';
import * as ClientV1WorkspacesListSlots from './commands/client-v1-workspaces-list-slots';
import * as ClientV1WorkspacesReadWorkspaceStaff from './commands/client-v1-workspaces-read-workspace-staff';
import * as ClientV1WorkspacesMarkNoShow from './commands/client-v1-workspaces-mark-no-show';
import * as ClientV1WorkspacesReadBookingTimeline from './commands/client-v1-workspaces-read-booking-timeline';
import * as ClientV1WorkspacesReadServiceType from './commands/client-v1-workspaces-read-service-type';
import * as ClientV1WorkspacesReadWorkspaceBooking from './commands/client-v1-workspaces-read-workspace-booking';
import * as ClientV1WorkspacesReadClient from './commands/client-v1-workspaces-read-client';
import * as ClientV1WorkspacesRejectBooking from './commands/client-v1-workspaces-reject-booking';
import * as ClientV1WorkspacesRescheduleBooking from './commands/client-v1-workspaces-reschedule-booking';
import * as ClientV1WorkspacesUpdateClient from './commands/client-v1-workspaces-update-client';
import * as ClientV1WorkspacesUpsertClient from './commands/client-v1-workspaces-upsert-client';

/*
 * Module
 */

export function register(program: Command): void {
  const group0 = program
    .command('apps')
    .description('apps commands');
  ClientV1AppsCancelAddedEvent.register(group0);
  ClientV1AppsUpdateAddedEvent.register(group0);

  const group1 = program
    .command('events')
    .description('events commands');
  ClientV1EventsCreateEvent.register(group1);
  ClientV1EventsCreateEventInvite.register(group1);

  const group2 = program
    .command('finance')
    .description('finance commands');
  ClientV1FinanceReadInvoiceSummary.register(group2);
  ClientV1FinanceReadInvoiceSummaries.register(group2);
  ClientV1FinanceReadWorkspacePayments.register(group2);

  const group3 = program
    .command('staff')
    .description('staff commands');
  ClientV1StaffReadTimeOff.register(group3);
  ClientV1StaffRemoveTimeOff.register(group3);
  ClientV1StaffUpsertTimeOff.register(group3);

  const group4 = program
    .command('users')
    .description('users commands');
  ClientV1UsersWhoami.register(group4);

  const group5 = program
    .command('webhooks')
    .description('webhooks commands');
  ClientV1WebhooksCreateOne.register(group5);
  ClientV1WebhooksDeleteOne.register(group5);
  ClientV1WebhooksReadOne.register(group5);
  ClientV1WebhooksReadDeliveries.register(group5);
  ClientV1WebhooksReadMany.register(group5);
  ClientV1WebhooksReplayDelivery.register(group5);
  ClientV1WebhooksRotateSecret.register(group5);
  ClientV1WebhooksTestOne.register(group5);
  ClientV1WebhooksUpdateOne.register(group5);

  const group6 = program
    .command('workspaces')
    .description('workspaces commands');
  ClientV1WorkspacesApproveBooking.register(group6);
  ClientV1WorkspacesArchiveClient.register(group6);
  ClientV1WorkspacesCancelBooking.register(group6);
  ClientV1WorkspacesCheckInBooking.register(group6);
  ClientV1WorkspacesCreateBooking.register(group6);
  ClientV1WorkspacesCreateClient.register(group6);
  ClientV1WorkspacesReadOne.register(group6);
  ClientV1WorkspacesListServiceTypes.register(group6);
  ClientV1WorkspacesReadWorkspaceBookings.register(group6);
  ClientV1WorkspacesReadClientBookings.register(group6);
  ClientV1WorkspacesListClients.register(group6);
  ClientV1WorkspacesListSlots.register(group6);
  ClientV1WorkspacesReadWorkspaceStaff.register(group6);
  ClientV1WorkspacesMarkNoShow.register(group6);
  ClientV1WorkspacesReadBookingTimeline.register(group6);
  ClientV1WorkspacesReadServiceType.register(group6);
  ClientV1WorkspacesReadWorkspaceBooking.register(group6);
  ClientV1WorkspacesReadClient.register(group6);
  ClientV1WorkspacesRejectBooking.register(group6);
  ClientV1WorkspacesRescheduleBooking.register(group6);
  ClientV1WorkspacesUpdateClient.register(group6);
  ClientV1WorkspacesUpsertClient.register(group6);

}
