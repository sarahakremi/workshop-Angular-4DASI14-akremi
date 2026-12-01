import { Routes } from '@angular/router';
import { Profile } from './compoments/profile/profile';
import { ConferenceList } from './compoments/conference-list/conference-list';
import { FriendList } from './compoments/friend-list/friend-list';
import { Notifications } from './compoments/notifications/notifications';
import { ConferenceDetails } from './compoments/conference-details/conference-details';
import { ErrorPage } from './compoments/error-page/error-page';

export const routes: Routes = [
  { path: '', redirectTo: 'conference-list', pathMatch: 'full' },
  { path: 'profil', component: Profile },
  { path: 'conference-list', component: ConferenceList },
  { path: 'amis', component: FriendList },
  { path: 'notifications', component: Notifications },
  { path: 'detail', component: ConferenceDetails },
  { path: '**', component: ErrorPage },
];
