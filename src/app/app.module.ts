import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomepageComponent } from './homepage/homepage.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { MediaComponent } from './media/media.component';
import { AdmissionComponent } from './admission/admission.component';
import { EnrollComponent } from './enroll/enroll.component';
import { LoginComponent } from './login/login.component';
import { AdminBoardComponent } from './Admin/admin-board/admin-board.component';
import { AcademicSetupComponent } from './Admin/academic-setup/academic-setup.component';
import { PagenavComponent } from './pagenav/pagenav.component';
import { FooterpageComponent } from './footerpage/footerpage.component';
import { AdminfooterComponent } from './Admin/adminfooter/adminfooter.component';
import { SidebarComponent } from './Admin/sidebar/sidebar.component';
import { AdminNavComponent } from './Admin/admin-nav/admin-nav.component';
import { SchAdmissionComponent } from './Admin/sch-admission/sch-admission.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { DetailsProfileComponent } from './Admin/details-profile/details-profile.component';
import { StudentListComponent } from './Admin/student-list/student-list.component';
import { AnnoucementsComponent } from './Admin/annoucements/annoucements.component';
import { NgxSimpleTextEditorModule } from 'ngx-simple-text-editor';
import { SchoolBillsComponent } from './Admin/school-bills/school-bills.component';
import { SchoolBillItemsComponent } from './Admin/school-bill-items/school-bill-items.component';
import { PayOnlineComponent } from './pay-online/pay-online.component';
import { Angular4PaystackModule } from 'angular4-paystack';
import { TeachersComponent } from './Admin/teachers/teachers.component';
import { SchoolStoreComponent } from './Admin/school-store/school-store.component';
import { StoreOrdersComponent } from './Admin/store-orders/store-orders.component';
import { TeacherBoardComponent } from './Teacher/teacher-board/teacher-board.component';
import { TeacherSideBarComponent } from './Teacher/teacher-side-bar/teacher-side-bar.component';
import { TeacherNavBarComponent } from './Teacher/teacher-nav-bar/teacher-nav-bar.component';
import { HeroSectionComponent } from './Teacher/hero-section/hero-section.component';
import { BreadCumbComponent } from './Teacher/bread-cumb/bread-cumb.component';
import { StudentListsComponent } from './Teacher/student-lists/student-lists.component';
import { TimetableComponent } from './Teacher/timetable/timetable.component';
import { AnnoucemeComponent } from './Teacher/annouceme/annouceme.component';
import { AttendancesComponent } from './Teacher/attendances/attendances.component';
import { CourseModuleComponent } from './Teacher/course-module/course-module.component';
import { CurriculumComponent } from './Teacher/curriculum/curriculum.component';
import { QuizComponent } from './Teacher/quiz/quiz.component';
import { QuizAttemptsComponent } from './Teacher/quiz-attempts/quiz-attempts.component';
import { QuizShowsComponent } from './Teacher/quiz-shows/quiz-shows.component';
import { ReportcardComponent } from './Teacher/reportcard/reportcard.component';
import { ReportsheetComponent } from './Teacher/reportsheet/reportsheet.component';
import { ShowReportComponent } from './Teacher/show-report/show-report.component';
import { StudentViewComponent } from './Teacher/student-view/student-view.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { CommentsComponent } from './Admin/comments/comments.component';
import { ViewReportCardComponent } from './Admin/view-report-card/view-report-card.component';
import { AdminPortalComponent } from './Admin/admin-portal/admin-portal.component';
import { StudentNavComponent } from './Student/student-nav/student-nav.component';
import { StudentSidebarComponent } from './Student/student-sidebar/student-sidebar.component';
import { StudentBoardComponent } from './Student/student-board/student-board.component';
import { StudentSectionComponent } from './Student/student-section/student-section.component';
import { StudentbreadComponent } from './Student/studentbread/studentbread.component';
import { StudentTimetableComponent } from './Student/student-timetable/student-timetable.component';
import { StudentAnnoucementComponent } from './Student/student-annoucement/student-annoucement.component';
import { StudentProfileComponent } from './Student/student-profile/student-profile.component';
import { InvoicingComponent } from './Student/invoicing/invoicing.component';
import { LearningPageComponent } from './Student/learning-page/learning-page.component';
import { LearningViewComponent } from './Student/learning-view/learning-view.component';
import { QuizDoneComponent } from './Student/quiz-done/quiz-done.component';
import { LearningReportComponent } from './Student/learning-report/learning-report.component';
import { ReportCardsComponent } from './Student/report-cards/report-cards.component';
import { ViewCardsComponent } from './Student/view-cards/view-cards.component';
import { StoresProductsComponent } from './Student/stores-products/stores-products.component';
import { QuickTestComponent } from './Student/quick-test/quick-test.component';
import { SampleQuizComponent } from './Student/sample-quiz/sample-quiz.component';
import { VideosShownComponent } from './Student/videos-shown/videos-shown.component';
import { NewsfeedComponent } from './newsfeed/newsfeed.component';
import { PromotionsComponent } from './Admin/promotions/promotions.component';
import { UploadedLessonsComponent } from './Admin/uploaded-lessons/uploaded-lessons.component';
import { CourseViewsComponent } from './Admin/course-views/course-views.component';
import { QuizChecksComponent } from './Admin/quiz-checks/quiz-checks.component';
import { ParentListComponent } from './Admin/parent-list/parent-list.component';
import { QuizMetricsComponent } from './Admin/quiz-metrics/quiz-metrics.component';
import { ReportMetricsComponent } from './Admin/report-metrics/report-metrics.component';
import { SystemHealthComponent } from './Admin/system-health/system-health.component';
import { StudentpasswordComponent } from './Admin/studentpassword/studentpassword.component';
import { AssignmentsComponent } from './Teacher/assignments/assignments.component';
import { SubmissionComponent } from './Teacher/submission/submission.component';
import { CBTEXamComponent } from './Student/cbtexam/cbtexam.component';
import { StoreProductComponent } from './Student/store-product/store-product.component';
import { PayStatusComponent } from './Student/pay-status/pay-status.component';
import { TransactionsComponent } from './Student/transactions/transactions.component';
import { OrdersViewComponent } from './Student/orders-view/orders-view.component';
import { ViewordersComponent } from './Admin/vieworders/vieworders.component';
import { WorkSheetComponent } from './Teacher/work-sheet/work-sheet.component';
import { WorkplanComponent } from './Student/workplan/workplan.component';
import { AuthInterceptor } from './Shared/auths.interceptor';
import { ReportTranscriptComponent } from './Teacher/report-transcript/report-transcript.component';

@NgModule({
  declarations: [
    AppComponent,
    HomepageComponent,
    AboutComponent,
    ContactComponent,
    MediaComponent,
    AdmissionComponent,
    EnrollComponent,
    LoginComponent,
    AdminBoardComponent,
    AcademicSetupComponent,
    PagenavComponent,
    FooterpageComponent,
    AdminfooterComponent,
    SidebarComponent,
    AdminNavComponent,
    SchAdmissionComponent,
    DetailsProfileComponent,
    StudentListComponent,
    AnnoucementsComponent,
    SchoolBillsComponent,
    SchoolBillItemsComponent,
    PayOnlineComponent,
    TeachersComponent,
    SchoolStoreComponent,
    StoreOrdersComponent,
    TeacherBoardComponent,
    TeacherSideBarComponent,
    TeacherNavBarComponent,
    HeroSectionComponent,
    BreadCumbComponent,
    StudentListsComponent,
    TimetableComponent,
    AnnoucemeComponent,
    AttendancesComponent,
    CourseModuleComponent,
    CurriculumComponent,
    QuizComponent,
    QuizAttemptsComponent,
    QuizShowsComponent,
    ReportcardComponent,
    ReportsheetComponent,
    ShowReportComponent,
    StudentViewComponent,
    NotFoundComponent,
    CommentsComponent,
    ViewReportCardComponent,
    AdminPortalComponent,
    StudentNavComponent,
    StudentSidebarComponent,
    StudentBoardComponent,
    StudentSectionComponent,
    StudentbreadComponent,
    StudentTimetableComponent,
    StudentAnnoucementComponent,
    StudentProfileComponent,
    InvoicingComponent,
    LearningPageComponent,
    LearningViewComponent,
    QuizDoneComponent,
    LearningReportComponent,
    ReportCardsComponent,
    ViewCardsComponent,
    StoresProductsComponent,
    QuickTestComponent,
    SampleQuizComponent,
    VideosShownComponent,
    NewsfeedComponent,
    PromotionsComponent,
    UploadedLessonsComponent,
    CourseViewsComponent,
    QuizChecksComponent,
    ParentListComponent,
    QuizMetricsComponent,
    ReportMetricsComponent,
    SystemHealthComponent,
    StudentpasswordComponent,
    AssignmentsComponent,
    SubmissionComponent,
    CBTEXamComponent,
    StoreProductComponent,
    PayStatusComponent,
    TransactionsComponent,
    OrdersViewComponent,
    ViewordersComponent,
    WorkSheetComponent,
    WorkplanComponent,
    ReportTranscriptComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ToastrModule.forRoot({
           timeOut: 5000,
           closeButton: true,
           tapToDismiss: true,
           extendedTimeOut: 1000,
           newestOnTop:true,
           preventDuplicates: false,
           progressBar: true,
         }),         
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    NgxPaginationModule,
    NgxSimpleTextEditorModule,
    Angular4PaystackModule.forRoot('pk_live_9cd22440262535e5842370a1d1102c1fca131eed'),

    // ALL TIME BEST CODE   pk_live_ad856834fe9b8f31bd9644836f144e5f87df42e7
    // QRCodeComponent
    //pk_test_cb2c4f1b59f40d15544d15b8a93f4cd4a6f57df2
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
