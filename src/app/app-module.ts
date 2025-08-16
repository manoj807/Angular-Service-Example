import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ListUser } from './components/list-user/list-user';
import { UserDetails } from './components/user-details/user-details';
import { UserService } from './services/user.service';
import { LoginService } from './services/login.service';
import { Post } from './components/post/post';
import { Random } from './components/random/random';
import { HTTP_INTERCEPTORS, HttpClientModule, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { OneInterceptor } from './components/interceptors/one.interceptors';


@NgModule({
  declarations: [
    App,
    ListUser,
    UserDetails,
    Post,
    Random
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    // HttpClientModule user provider
    
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
   provideHttpClient(withInterceptorsFromDi()),
   {
    provide:HTTP_INTERCEPTORS,
    useClass:OneInterceptor,
    multi:true
   }
    // UserService,
    // LoginService
  ],
  bootstrap: [App]
})
export class AppModule { }
